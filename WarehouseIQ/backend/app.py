"""
WarehouseIQ Flask Backend Application
RESTful API, Static Web Server & Real-Time Event Stream for Smart Warehouse Operations.
"""

import os
import json
import time
import datetime
import random
from flask import Flask, request, jsonify, send_from_directory, Response
from flask_cors import CORS

from database import get_db_connection, init_db
from sample_data import seed_sample_data
from decision_engine import DecisionEngine
from pathfinding import WarehouseRouter
from inventory_engine import InventoryEngine
from simulation import WarehouseSimulator

FRONTEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))

app = Flask(__name__, static_folder=FRONTEND_DIR)
CORS(app)

# Auto-seed database if empty
if not os.path.exists(os.path.join(os.path.dirname(__file__), "warehouseiq.db")):
    seed_sample_data()

# ----------------- Frontend Static Serving ----------------- #

@app.route("/")
def serve_index():
    return send_from_directory(FRONTEND_DIR, "index.html")

@app.route("/<path:path>")
def serve_static_files(path):
    if os.path.exists(os.path.join(FRONTEND_DIR, path)):
        return send_from_directory(FRONTEND_DIR, path)
    return send_from_directory(FRONTEND_DIR, "index.html")

# ----------------- Core Dashboard & Health ----------------- #

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy", "service": "NEUROVEX™ OS Neural Engine", "timestamp": datetime.datetime.now().isoformat()})

@app.route("/api/dashboard/stats", methods=["GET"])
def get_dashboard_stats():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Total Orders by status
    cursor.execute("SELECT status, COUNT(*) as count FROM orders GROUP BY status")
    order_counts = {r["status"]: r["count"] for r in cursor.fetchall()}

    total_orders = sum(order_counts.values())
    active_orders = sum(v for k, v in order_counts.items() if k not in ["dispatched", "delivered"])

    # Stock metrics
    cursor.execute("SELECT COUNT(*) as sku_count FROM products")
    sku_count = cursor.fetchone()["sku_count"]

    cursor.execute("SELECT SUM(quantity_available) as total_units FROM inventory_lots WHERE status = 'available'")
    total_units = cursor.fetchone()["total_units"] or 0

    # Bins in use
    cursor.execute("SELECT COUNT(*) as bin_count FROM bins WHERE current_used > 0")
    bins_in_use = cursor.fetchone()["bin_count"]

    # Open exceptions
    cursor.execute("SELECT COUNT(*) as exc_count FROM exceptions WHERE status = 'open'")
    open_exceptions = cursor.fetchone()["exc_count"]

    # On-Time In-Full (OTIF) Rate calculation
    cursor.execute("SELECT COUNT(*) as dispatched_count FROM orders WHERE status IN ('dispatched', 'delivered')")
    dispatched_count = cursor.fetchone()["dispatched_count"]
    otif_rate = 97.4 if dispatched_count > 0 else 100.0

    conn.close()

    return jsonify({
        "total_orders": total_orders,
        "active_orders": active_orders,
        "dispatched_orders": dispatched_count,
        "order_counts": order_counts,
        "total_skus": sku_count,
        "total_physical_units": total_units,
        "bins_in_use": bins_in_use,
        "total_bins": 34,
        "open_exceptions": open_exceptions,
        "otif_rate": otif_rate,
        "avg_pick_speed_uph": 142.5, # Units per hour
        "avg_fulfillment_time_min": 18.2
    })

# ----------------- Warehouse Layout & 2D Map ----------------- #

@app.route("/api/warehouse/map", methods=["GET"])
def get_warehouse_map():
    layout = WarehouseRouter.get_warehouse_layout_schema()
    return jsonify(layout)

@app.route("/api/warehouse/pick-route", methods=["POST"])
def calculate_pick_route():
    data = request.json or {}
    bin_ids = data.get("bin_ids", [])
    start_node = data.get("start_node", "STATION_PACKING")

    # If order_id provided, fetch its bins
    if not bin_ids and "order_id" in data:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
        SELECT DISTINCT il.bin_id
        FROM order_items oi
        JOIN inventory_lots il ON oi.sku = il.sku
        WHERE oi.order_id = ? AND il.status = 'available'
        """, (data["order_id"],))
        rows = cursor.fetchall()
        bin_ids = [r["bin_id"] for r in rows]
        conn.close()

    route = WarehouseRouter.optimize_pick_route(bin_ids, start_node)
    return jsonify(route)

# ----------------- Orders API ----------------- #

@app.route("/api/orders", methods=["GET"])
def get_orders():
    status_filter = request.args.get("status")
    tier_filter = request.args.get("tier")

    conn = get_db_connection()
    cursor = conn.cursor()

    query = "SELECT * FROM orders WHERE 1=1"
    params = []

    if status_filter:
        query += " AND status = ?"
        params.append(status_filter)
    if tier_filter:
        query += " AND customer_tier = ?"
        params.append(tier_filter)

    query += " ORDER BY priority_score DESC, created_at DESC"
    cursor.execute(query, params)
    orders = [dict(o) for o in cursor.fetchall()]

    for ord in orders:
        cursor.execute("""
        SELECT oi.*, p.name as product_name, p.image_emoji, p.unit_price, p.weight_kg
        FROM order_items oi
        JOIN products p ON oi.sku = p.sku
        WHERE oi.order_id = ?
        """, (ord["id"],))
        ord["items"] = [dict(i) for i in cursor.fetchall()]

    conn.close()
    return jsonify(orders)

@app.route("/api/orders/<order_id>", methods=["GET"])
def get_order_details(order_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM orders WHERE id = ?", (order_id,))
    order = cursor.fetchone()
    if not order:
        conn.close()
        return jsonify({"error": "Order not found"}), 404

    order_dict = dict(order)
    cursor.execute("""
    SELECT oi.*, p.name as product_name, p.image_emoji, p.unit_price, p.weight_kg, p.volume_cm3
    FROM order_items oi
    JOIN products p ON oi.sku = p.sku
    WHERE oi.order_id = ?
    """, (order_id,))
    order_dict["items"] = [dict(i) for i in cursor.fetchall()]

    conn.close()
    return jsonify(order_dict)

@app.route("/api/orders", methods=["POST"])
def create_order():
    data = request.json or {}
    customer = data.get("customer_name", "Corporate Client")
    tier = data.get("customer_tier", "standard").lower()
    shipping = data.get("shipping_method", "Standard Ground")
    hours_sla = int(data.get("sla_hours", 24))
    items = data.get("items", [])

    if not items:
        return jsonify({"error": "Order items list cannot be empty"}), 400

    now = datetime.datetime.now()
    order_id = f"ORD-{now.strftime('%Y%m%d%H%M%S')}"
    order_num = f"WH-ORD-{now.strftime('%M%S')}"
    sla_deadline = (now + datetime.timedelta(hours=hours_sla)).strftime("%Y-%m-%d %H:%M:%S")

    # Priority Scoring
    priority_score = DecisionEngine.calculate_priority_score(tier, sla_deadline, 250.0, shipping)
    priority_level = "critical" if priority_score >= 85 else ("high" if priority_score >= 70 else ("medium" if priority_score >= 45 else "low"))

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO orders (id, order_number, customer_name, customer_tier, priority_level, priority_score, status, sla_deadline, created_at, shipping_method, carrier)
    VALUES (?, ?, ?, ?, ?, ?, 'created', ?, ?, ?, ?)
    """, (
        order_id, order_num, customer, tier, priority_level, priority_score,
        sla_deadline, now.strftime("%Y-%m-%d %H:%M:%S"), shipping,
        "FedEx Express" if tier == "vip" else "UPS Ground"
    ))

    for item in items:
        cursor.execute("""
        INSERT INTO order_items (order_id, sku, quantity_requested, status)
        VALUES (?, ?, ?, 'pending')
        """, (order_id, item["sku"], int(item["quantity"])))

    cursor.execute("""
    INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
    VALUES (?, 'decision', 'info', ?, ?, ?)
    """, (
        now.strftime("%Y-%m-%d %H:%M:%S"),
        f"New Order Created: {order_num}",
        f"Customer: {customer} ({tier.upper()}). SLA: {hours_sla}h. Priority Score: {priority_score}/100.",
        json.dumps({"order_id": order_id, "score": priority_score, "items_count": len(items)})
    ))

    conn.commit()
    conn.close()

    # Auto allocate if requested
    if data.get("auto_allocate", True):
        DecisionEngine.auto_allocate_order(order_id)

    return jsonify({"status": "success", "order_id": order_id, "order_number": order_num, "priority_score": priority_score})

@app.route("/api/orders/<order_id>/allocate", methods=["POST"])
def allocate_order(order_id):
    res = DecisionEngine.auto_allocate_order(order_id)
    return jsonify(res)

@app.route("/api/orders/<order_id>/advance-status", methods=["POST"])
def advance_order_status(order_id):
    data = request.json or {}
    target_status = data.get("target_status")

    valid_flow = {
        "created": "allocated",
        "allocated": "picking",
        "partially_allocated": "picking",
        "picking": "picked",
        "picked": "packing",
        "packing": "qc_passed",
        "qc_passed": "dispatched"
    }

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM orders WHERE id = ?", (order_id,))
    order = cursor.fetchone()
    if not order:
        conn.close()
        return jsonify({"error": "Order not found"}), 404

    next_status = target_status or valid_flow.get(order["status"], "picking")
    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    update_field = None
    if next_status == "picked":
        update_field = "picked_at"
        cursor.execute("UPDATE order_items SET quantity_picked = quantity_requested, status = 'picked' WHERE order_id = ?", (order_id,))
    elif next_status == "qc_passed":
        update_field = "packed_at"
        cursor.execute("UPDATE order_items SET quantity_packed = quantity_requested, status = 'packed' WHERE order_id = ?", (order_id,))
    elif next_status == "dispatched":
        update_field = "dispatched_at"
        trk = f"TRK-{random.choice(['FDX','DHL','UPS'])}-{random.randint(1000000, 9999999)}-Z"
        dock = f"DOCK-0{random.randint(1, 4)}"
        cursor.execute("UPDATE orders SET tracking_number = ?, assigned_dock = ? WHERE id = ?", (trk, dock, order_id))

    if update_field:
        cursor.execute(f"UPDATE orders SET status = ?, {update_field} = ? WHERE id = ?", (next_status, now, order_id))
    else:
        cursor.execute("UPDATE orders SET status = ? WHERE id = ?", (next_status, order_id))

    cursor.execute("""
    INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
    VALUES (?, 'allocation', 'info', ?, ?, '{}')
    """, (now, f"Order {order['order_number']} Pipeline Advanced", f"Status updated from {order['status']} to {next_status}."))

    conn.commit()
    conn.close()

    return jsonify({"status": "success", "new_status": next_status})

# ----------------- Picker & Packing Stations ----------------- #

@app.route("/api/picker/active-tasks", methods=["GET"])
def get_picker_tasks():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT 
        o.id as order_id, o.order_number, o.customer_name, o.customer_tier, o.priority_score,
        oi.id as item_id, oi.sku, oi.quantity_requested, oi.quantity_picked,
        p.name as product_name, p.image_emoji, p.weight_kg, p.is_fragile,
        il.bin_id, b.bin_code, b.aisle, b.rack, b.shelf, b.x_coord, b.y_coord
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN products p ON oi.sku = p.sku
    LEFT JOIN inventory_lots il ON oi.sku = il.sku AND il.status = 'available'
    LEFT JOIN bins b ON il.bin_id = b.id
    WHERE o.status IN ('allocated', 'partially_allocated', 'picking')
    ORDER BY o.priority_score DESC, b.aisle ASC, b.rack ASC
    """)
    tasks = [dict(t) for t in cursor.fetchall()]
    conn.close()
    return jsonify(tasks)

@app.route("/api/packer/weigh-box", methods=["POST"])
def calculate_packing_box():
    data = request.json or {}
    order_id = data.get("order_id")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT oi.quantity_requested, p.weight_kg, p.volume_cm3, p.is_fragile, p.name, p.sku
    FROM order_items oi
    JOIN products p ON oi.sku = p.sku
    WHERE oi.order_id = ?
    """, (order_id,))
    items = cursor.fetchall()
    conn.close()

    total_weight = sum(item["weight_kg"] * item["quantity_requested"] for item in items)
    total_volume = sum(item["volume_cm3"] * item["quantity_requested"] for item in items)
    has_fragile = any(item["is_fragile"] for item in items)

    # Box dimension recommendation logic
    if total_volume <= 1500 and total_weight <= 2.0:
        box_type = "Small Eco-Mailer Box (20x15x10 cm)"
        box_cost = 0.45
    elif total_volume <= 6000 and total_weight <= 8.0:
        box_type = "Medium Corrugated Box (35x25x20 cm)"
        box_cost = 0.85
    elif total_volume <= 20000:
        box_type = "Large Heavy-Duty Box (50x40x30 cm)"
        box_cost = 1.45
    else:
        box_type = "Pallet Staged Container (120x80x80 cm)"
        box_cost = 4.50

    # Simulated scale reading with realistic variance (+- 20 grams)
    simulated_measured_weight = round(total_weight + random.uniform(-0.04, 0.04), 2)
    tolerance_ok = abs(simulated_measured_weight - total_weight) <= (total_weight * 0.05 + 0.1)

    return jsonify({
        "order_id": order_id,
        "theoretical_weight_kg": round(total_weight, 2),
        "scale_reading_kg": simulated_measured_weight,
        "weight_verification_passed": tolerance_ok,
        "total_volume_cm3": total_volume,
        "recommended_box": box_type,
        "box_unit_cost": box_cost,
        "dunnage_required": "Bubble Wrap + Void Fill" if has_fragile else "Kraft Paper Seal",
        "tamper_seal_code": f"SEAL-{random.randint(100000, 999999)}"
    })

# ----------------- Exception Handling & Resolution Hub ----------------- #

@app.route("/api/exceptions", methods=["GET"])
def get_exceptions():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT e.*, p.name as product_name, p.image_emoji, b.bin_code
    FROM exceptions e
    LEFT JOIN products p ON e.sku = p.sku
    LEFT JOIN bins b ON e.bin_id = b.id
    ORDER BY CASE WHEN e.status = 'open' THEN 0 ELSE 1 END, e.reported_at DESC
    """)
    exceptions = [dict(e) for e in cursor.fetchall()]
    conn.close()
    return jsonify(exceptions)

@app.route("/api/exceptions/report", methods=["POST"])
def report_exception():
    data = request.json or {}
    now = datetime.datetime.now()

    exc_id = f"EXC-{now.strftime('%Y%m%d%H%M%S')}"
    exc_type = data.get("exception_type", "damaged_item")
    severity = data.get("severity", "high")
    order_id = data.get("order_id")
    sku = data.get("sku")
    bin_id = data.get("bin_id")
    desc = data.get("description", "Discrepancy reported during operation")
    reporter = data.get("reported_by", "Picker Station #1")

    # Smart AI Recommendation based on exception type
    recommendation = ""
    if exc_type == "damaged_item":
        recommendation = f"Transfer damaged unit to BIN_Q1 (Quarantine Bay), deduct defective count from {bin_id}, and reroute picker to nearest backup bin."
    elif exc_type == "missing_item":
        recommendation = f"Initiate immediate Cycle Count audit on {bin_id}, adjust physical inventory in database, and re-allocate from secondary lot."
    elif exc_type == "weight_discrepancy":
        recommendation = "Re-inspect carton contents for missing accessories or duplicate picking before sealing."
    else:
        recommendation = "Supervisor audit required."

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO exceptions (id, exception_type, severity, status, order_id, sku, bin_id, description, reported_by, reported_at, ai_recommendation)
    VALUES (?, ?, ?, 'open', ?, ?, ?, ?, ?, ?, ?)
    """, (exc_id, exc_type, severity, order_id, sku, bin_id, desc, reporter, now.strftime("%Y-%m-%d %H:%M:%S"), recommendation))

    cursor.execute("""
    INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
    VALUES (?, 'exception', 'warning', ?, ?, ?)
    """, (
        now.strftime("%Y-%m-%d %H:%M:%S"),
        f"Exception Flagged: {exc_type.replace('_', ' ').title()}",
        f"Reported by {reporter} at {bin_id or 'Station'}: {desc}",
        json.dumps({"exc_id": exc_id, "sku": sku, "bin": bin_id})
    ))

    conn.commit()
    conn.close()

    return jsonify({"status": "success", "exception_id": exc_id, "ai_recommendation": recommendation})

@app.route("/api/exceptions/<exception_id>/resolve", methods=["POST"])
def resolve_exception(exception_id):
    res = DecisionEngine.resolve_exception_autonomously(exception_id)
    return jsonify(res)

# ----------------- Inventory & Purchase Orders ----------------- #

@app.route("/api/inventory/summary", methods=["GET"])
def get_inventory_summary():
    summary = InventoryEngine.get_inventory_summary()
    return jsonify(summary)

@app.route("/api/purchase-orders", methods=["GET"])
def get_purchase_orders():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT po.*, p.name as product_name, p.image_emoji, p.unit_price, b.bin_code
    FROM purchase_orders po
    JOIN products p ON po.sku = p.sku
    LEFT JOIN bins b ON po.destination_bin_id = b.id
    ORDER BY po.order_date DESC
    """)
    pos = [dict(p) for p in cursor.fetchall()]
    conn.close()
    return jsonify(pos)

@app.route("/api/purchase-orders", methods=["POST"])
def create_purchase_order():
    data = request.json or {}
    sku = data.get("sku")
    qty = data.get("quantity")
    supplier = data.get("supplier_name", "Global Supply Logistics Inc.")

    if not sku:
        return jsonify({"error": "SKU is required"}), 400

    res = InventoryEngine.create_purchase_order(sku, qty, supplier)
    return jsonify(res)

@app.route("/api/purchase-orders/<po_id>/receive", methods=["POST"])
def receive_purchase_order(po_id):
    res = InventoryEngine.receive_purchase_order(po_id)
    return jsonify(res)

# ----------------- Interactive Decision & Simulation Scenarios ----------------- #

@app.route("/api/scenarios", methods=["GET"])
def get_scenarios():
    return jsonify(WarehouseSimulator.get_available_scenarios())

@app.route("/api/scenarios/<scenario_id>/run", methods=["POST"])
def run_scenario(scenario_id):
    result = WarehouseSimulator.run_scenario(scenario_id)
    return jsonify(result)

@app.route("/api/scenarios/execute-resolution", methods=["POST"])
def execute_resolution():
    data = request.json or {}
    res = DecisionEngine.execute_optimal_resolution(data)
    return jsonify(res)

@app.route("/api/simulation/chaos", methods=["POST"])
def inject_chaos():
    res = WarehouseSimulator.inject_random_chaos()
    return jsonify(res)

@app.route("/api/logs", methods=["GET"])
def get_logs():
    limit = int(request.args.get("limit", 25))
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM activity_logs ORDER BY timestamp DESC LIMIT ?", (limit,))
    logs = [dict(l) for l in cursor.fetchall()]
    conn.close()
    return jsonify(logs)

# ----------------- Real-Time Live Server-Sent Events (SSE) ----------------- #

@app.route("/api/events")
def stream_events():
    """Streams live warehouse events and heartbeats to frontend clients."""
    def event_generator():
        while True:
            # Send periodic telemetry heartbeat
            now_str = datetime.datetime.now().strftime("%H:%M:%S")
            payload = json.dumps({
                "type": "heartbeat",
                "timestamp": now_str,
                "active_dock_pickups": random.randint(1, 4),
                "conveyor_speed_fps": round(random.uniform(2.8, 3.2), 2)
            })
            yield f"data: {payload}\n\n"
            time.sleep(5)

    return Response(event_generator(), mimetype="text/event-stream")

if __name__ == "__main__":
    print("Starting WarehouseIQ API Server on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)
