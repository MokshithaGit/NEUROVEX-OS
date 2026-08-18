"""
WarehouseIQ Inventory & Predictive Reorder Engine
Handles stock monitoring, ABC analysis, safety stock alerts, and automated purchase order restock.
"""

import sqlite3
import datetime
import json
from database import get_db_connection

class InventoryEngine:
    """
    Inventory Health, Stockout Prevention & Replenishment Intelligence.
    """

    @staticmethod
    def get_inventory_summary():
        """
        Computes real-time stock levels, health indicators, safety stock alerts, and ABC classification.
        """
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
        SELECT 
            p.*,
            COALESCE(SUM(il.quantity_available), 0) as total_available,
            COALESCE(SUM(il.quantity_reserved), 0) as total_reserved,
            COUNT(DISTINCT il.bin_id) as bin_count,
            GROUP_CONCAT(DISTINCT il.bin_id) as allocated_bins
        FROM products p
        LEFT JOIN inventory_lots il ON p.sku = il.sku AND il.status = 'available'
        GROUP BY p.sku
        ORDER BY p.abc_class ASC, total_available ASC
        """)
        products = [dict(r) for r in cursor.fetchall()]

        # Compute calculated metrics
        low_stock_count = 0
        out_of_stock_count = 0
        critical_alerts = []

        for p in products:
            avail = p["total_available"]
            safety = p["min_safety_stock"]
            reorder_pt = p["reorder_point"]

            # Simulated daily velocity based on ABC class
            velocity_map = {"A": 8.5, "B": 4.0, "C": 1.2}
            daily_burn = velocity_map.get(p["abc_class"], 3.0)
            p["daily_velocity"] = daily_burn
            p["days_of_inventory"] = round(avail / daily_burn, 1) if daily_burn > 0 else 99.0

            if avail == 0:
                p["stock_status"] = "OUT_OF_STOCK"
                out_of_stock_count += 1
                critical_alerts.append({
                    "sku": p["sku"],
                    "name": p["name"],
                    "severity": "critical",
                    "message": f"OUT OF STOCK! Safety threshold is {safety} units."
                })
            elif avail <= safety:
                p["stock_status"] = "CRITICAL_LOW"
                low_stock_count += 1
                critical_alerts.append({
                    "sku": p["sku"],
                    "name": p["name"],
                    "severity": "high",
                    "message": f"Stock ({avail}) below safety stock ({safety}). Restock immediately."
                })
            elif avail <= reorder_pt:
                p["stock_status"] = "REORDER_RECOMMENDED"
                low_stock_count += 1
            else:
                p["stock_status"] = "HEALTHY"

        conn.close()

        return {
            "products": products,
            "total_skus": len(products),
            "low_stock_count": low_stock_count,
            "out_of_stock_count": out_of_stock_count,
            "critical_alerts": critical_alerts
        }

    @staticmethod
    def create_purchase_order(sku, quantity=None, supplier_name="AutoReplenish Premier Vendor"):
        """
        Creates an automated Purchase Order for depleted SKU.
        """
        conn = get_db_connection()
        cursor = conn.cursor()
        now = datetime.datetime.now()

        cursor.execute("SELECT * FROM products WHERE sku = ?", (sku,))
        product = cursor.fetchone()
        if not product:
            conn.close()
            return {"error": "Product not found"}

        order_qty = quantity or product["reorder_quantity"]
        lead_days = product["lead_time_days"]
        delivery_date = (now + datetime.timedelta(days=lead_days)).strftime("%Y-%m-%d")

        po_id = f"PO-{datetime.datetime.now().strftime('%Y%m%d%H%M%S')}"
        po_number = f"PO-AUTO-{datetime.datetime.now().strftime('%M%S')}"

        # Find primary bin for this SKU
        cursor.execute("SELECT bin_id FROM inventory_lots WHERE sku = ? LIMIT 1", (sku,))
        bin_row = cursor.fetchone()
        dest_bin = bin_row["bin_id"] if bin_row else "BIN_A1-S1"

        cursor.execute("""
        INSERT INTO purchase_orders (id, po_number, supplier_name, sku, quantity, status, order_date, expected_delivery, destination_bin_id)
        VALUES (?, ?, ?, ?, ?, 'ordered', ?, ?, ?)
        """, (po_id, po_number, supplier_name, sku, order_qty, now.strftime("%Y-%m-%d"), delivery_date, dest_bin))

        cursor.execute("""
        INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
        VALUES (?, 'inventory', 'info', ?, ?, ?)
        """, (
            now.strftime("%Y-%m-%d %H:%M:%S"),
            f"Auto-Generated PO: {po_number}",
            f"Reorder PO triggered for {order_qty} units of {product['name']} ({sku}). Lead time: {lead_days} days.",
            json.dumps({"po_number": po_number, "sku": sku, "quantity": order_qty, "supplier": supplier_name})
        ))

        conn.commit()
        conn.close()

        return {
            "status": "success",
            "po_id": po_id,
            "po_number": po_number,
            "quantity": order_qty,
            "expected_delivery": delivery_date
        }

    @staticmethod
    def receive_purchase_order(po_id):
        """
        Receives an in-transit Purchase Order at the receiving dock:
        1. Adds stock to inventory_lots and bins.
        2. Automatically fulfills any backordered or partially-allocated orders waiting for this SKU!
        """
        conn = get_db_connection()
        cursor = conn.cursor()
        now = datetime.datetime.now()

        cursor.execute("SELECT * FROM purchase_orders WHERE id = ? OR po_number = ?", (po_id, po_id))
        po = cursor.fetchone()
        if not po:
            conn.close()
            return {"error": "Purchase order not found"}

        if po["status"] == "received":
            conn.close()
            return {"error": "Purchase order is already received"}

        sku = po["sku"]
        qty = po["quantity"]
        dest_bin = po["destination_bin_id"] or "BIN_A1-S1"
        lot_num = f"LOT-REC-{datetime.datetime.now().strftime('%H%M%S')}"

        # 1. Insert new inventory lot
        cursor.execute("""
        INSERT INTO inventory_lots (sku, bin_id, lot_number, quantity_available, quantity_reserved, received_date, unit_cost, status)
        VALUES (?, ?, ?, ?, 0, ?, 45.0, 'available')
        """, (sku, dest_bin, lot_num, qty, now.strftime("%Y-%m-%d")))

        # 2. Update bin used capacity
        cursor.execute("UPDATE bins SET current_used = current_used + ? WHERE id = ?", (qty, dest_bin))

        # 3. Mark PO as received
        cursor.execute("""
        UPDATE purchase_orders 
        SET status = 'received', received_date = ?
        WHERE id = ?
        """, (now.strftime("%Y-%m-%d %H:%M:%S"), po["id"]))

        # 4. Auto-fulfill backordered/short orders waiting for this SKU
        cursor.execute("""
        SELECT oi.*, o.order_number, o.customer_name
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        WHERE oi.sku = ? AND oi.status IN ('short', 'pending')
        ORDER BY o.priority_score DESC
        """, (sku,))
        waiting_items = cursor.fetchall()

        fulfilled_orders = []
        remaining_received = qty

        for item in waiting_items:
            if remaining_received <= 0:
                break
            needed = item["quantity_requested"] - item["quantity_allocated"]
            if needed <= 0:
                continue

            allocate_qty = min(remaining_received, needed)
            remaining_received -= allocate_qty

            cursor.execute("""
            UPDATE order_items 
            SET quantity_allocated = quantity_allocated + ?, status = 'allocated'
            WHERE id = ?
            """, (allocate_qty, item["id"]))

            # Check if order is fully allocated
            cursor.execute("""
            SELECT COUNT(*) as unallocated 
            FROM order_items 
            WHERE order_id = ? AND quantity_allocated < quantity_requested
            """, (item["order_id"],))
            unalloc = cursor.fetchone()["unallocated"]

            if unalloc == 0:
                cursor.execute("""
                UPDATE orders SET status = 'allocated', allocated_at = ? WHERE id = ?
                """, (now.strftime("%Y-%m-%d %H:%M:%S"), item["order_id"]))
                fulfilled_orders.append(item["order_number"])

        cursor.execute("""
        INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
        VALUES (?, 'inventory', 'success', ?, ?, ?)
        """, (
            now.strftime("%Y-%m-%d %H:%M:%S"),
            f"Stock Ingestion: {po['po_number']} Received",
            f"Restocked {qty} units of {sku} into {dest_bin}. Auto-allocated to {len(fulfilled_orders)} waiting orders.",
            json.dumps({"po": po["po_number"], "restocked": qty, "auto_fulfilled_orders": fulfilled_orders})
        ))

        conn.commit()
        conn.close()

        return {
            "status": "success",
            "message": f"Received {qty} units into {dest_bin}. Auto-allocated to {len(fulfilled_orders)} waiting orders.",
            "auto_fulfilled_orders": fulfilled_orders
        }
