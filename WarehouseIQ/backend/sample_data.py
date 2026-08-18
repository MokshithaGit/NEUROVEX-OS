"""
WarehouseIQ Sample Data Seeder
Populates realistic zones, bins, products, inventory lots, orders, exceptions, and purchase orders.
"""

import sqlite3
import datetime
import random
import json
from database import get_db_connection, init_db

def seed_sample_data():
    init_db(reset=True)
    conn = get_db_connection()
    cursor = conn.cursor()

    now = datetime.datetime.now()

    # 1. Zones
    zones = [
        ("ZONE_A", "Zone A - High Velocity Tech", "electronics", "#3B82F6", "High-velocity consumer electronics and precision gadgets"),
        ("ZONE_B", "Zone B - Apparel & General", "apparel", "#10B981", "Fast-fashion apparel, accessories, and packaged retail items"),
        ("ZONE_C", "Zone C - Bulk & Heavy Tools", "industrial", "#F59E0B", "Heavy machinery parts, power tools, and palletized bulk items"),
        ("ZONE_D", "Zone D - Cold Chain & Pharma", "cold_chain", "#06B6D4", "Temperature-controlled medical supplies, health supplements, and perishables"),
        ("ZONE_Q", "Zone Q - Quarantine & RMA", "quarantine", "#EF4444", "Defective, damaged, or pending-investigation inventory quarantine bay")
    ]

    for z in zones:
        cursor.execute("INSERT INTO zones VALUES (?, ?, ?, ?, ?)", z)

    # 2. Bins (32 warehouse grid bins + special stations)
    bins = []
    # Grid setup:
    # Aisle A: x=100-220, y=100-350
    # Aisle B: x=320-440, y=100-350
    # Aisle C: x=540-660, y=100-350
    # Aisle D: x=760-880, y=100-350
    
    zone_aisles = [
        ("ZONE_A", "A", 120, "ambient"),
        ("ZONE_B", "B", 340, "ambient"),
        ("ZONE_C", "C", 560, "ambient"),
        ("ZONE_D", "D", 780, "refrigerated")
    ]

    for zone_id, aisle, base_x, temp in zone_aisles:
        for rack in range(1, 5): # 4 racks per aisle
            for shelf in range(1, 3): # 2 shelves per rack
                bin_code = f"{aisle}{rack}-S{shelf}"
                bin_id = f"BIN_{bin_code}"
                x = base_x + (shelf - 1) * 45
                y = 100 + (rack - 1) * 75
                bins.append((
                    bin_id, zone_id, aisle, rack, shelf, bin_code,
                    x, y, 120, 0, 0, 1, temp
                ))

    # Quarantine Bins
    bins.append(("BIN_Q1", "ZONE_Q", "Q", 1, 1, "Q1-HOLD", 930, 120, 50, 0, 1, 1, "ambient"))
    bins.append(("BIN_Q2", "ZONE_Q", "Q", 1, 2, "Q2-HOLD", 930, 195, 50, 0, 1, 1, "refrigerated"))

    for b in bins:
        cursor.execute("""
        INSERT INTO bins (id, zone_id, aisle, rack, shelf, bin_code, x_coord, y_coord, max_capacity, current_used, is_quarantine, is_active, temperature_control)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, b)

    # 3. Products (26 realistic SKUs)
    products = [
        # Electronics (Zone A) - High Value / Fast Moving
        ("SKU-TECH-001", "ProSound Noise-Canceling Headphones", "Electronics", 199.99, 0.45, 1200, 15, 25, 60, 2, "A", "🎧", "SKU-TECH-002", 1, 0),
        ("SKU-TECH-002", "ProSound Lite Wireless Earbuds", "Electronics", 129.99, 0.15, 400, 20, 30, 80, 2, "A", "🎵", "SKU-TECH-001", 1, 0),
        ("SKU-TECH-003", "UltraVision 4K Action Camera", "Electronics", 349.99, 0.35, 800, 10, 15, 40, 4, "A", "📷", None, 1, 0),
        ("SKU-TECH-004", "MagCharge 100W GaN Fast Charger", "Electronics", 49.99, 0.25, 300, 25, 40, 100, 2, "A", "🔌", "SKU-TECH-005", 0, 0),
        ("SKU-TECH-005", "PowerPulse 20000mAh PowerBank", "Electronics", 59.99, 0.42, 600, 20, 35, 80, 3, "B", "🔋", "SKU-TECH-004", 0, 0),
        ("SKU-TECH-006", "SmartTrack GPS Asset Tag 4-Pack", "Electronics", 79.99, 0.10, 200, 15, 25, 50, 2, "B", "📍", None, 0, 0),
        ("SKU-TECH-007", "QuantumMechanical Gaming Keyboard", "Electronics", 149.99, 1.10, 3200, 8, 15, 30, 3, "B", "⌨️", None, 1, 0),

        # Apparel & Retail (Zone B)
        ("SKU-APP-001", "ThermaDry Performance Jacket - L", "Apparel", 89.99, 0.65, 2500, 20, 30, 75, 4, "A", "🧥", "SKU-APP-002", 0, 0),
        ("SKU-APP-002", "ThermaDry Performance Jacket - XL", "Apparel", 89.99, 0.70, 2700, 15, 25, 60, 4, "A", "🧥", "SKU-APP-001", 0, 0),
        ("SKU-APP-003", "AeroFlex Running Shoes (US 10)", "Apparel", 119.99, 0.85, 4000, 12, 20, 50, 5, "A", "👟", None, 0, 0),
        ("SKU-APP-004", "HydroShield Waterproof Backpack 30L", "Apparel", 74.99, 0.95, 5000, 15, 20, 40, 3, "B", "🎒", None, 0, 0),
        ("SKU-APP-005", "Merino Wool Thermal Socks (3-Pack)", "Apparel", 24.99, 0.18, 500, 30, 50, 120, 2, "C", "🧦", None, 0, 0),
        ("SKU-APP-006", "Polarized UV400 Tactical Sunglasses", "Apparel", 45.00, 0.08, 300, 25, 35, 90, 2, "B", "🕶️", None, 1, 0),

        # Industrial & Heavy (Zone C)
        ("SKU-IND-001", "MaxTorque 20V Cordless Brushless Drill", "Industrial", 189.99, 2.80, 8500, 6, 12, 25, 6, "A", "🛠️", "SKU-IND-002", 0, 0),
        ("SKU-IND-002", "MaxTorque 18V Compact Impact Driver", "Industrial", 159.99, 2.20, 7200, 8, 14, 30, 5, "B", "🔧", "SKU-IND-001", 0, 0),
        ("SKU-IND-003", "Precision Laser Measure 100m", "Industrial", 69.99, 0.30, 600, 10, 18, 40, 3, "B", "📐", None, 1, 0),
        ("SKU-IND-004", "Heavy-Duty Hydraulic Floor Jack 3-Ton", "Industrial", 219.99, 14.50, 28000, 4, 8, 15, 7, "C", "🏗️", None, 0, 0),
        ("SKU-IND-005", "Industrial Grade Ratchet Straps (4pk)", "Industrial", 39.99, 3.20, 6000, 20, 30, 60, 3, "B", "🪢", None, 0, 0),
        ("SKU-IND-006", "Diamond Edge Multi-Material Saw Blades", "Industrial", 54.99, 0.90, 1200, 15, 22, 50, 4, "C", "🪚", None, 0, 0),

        # Cold Chain & Pharma (Zone D)
        ("SKU-COLD-001", "BioVaccine Stability Transport Pack", "ColdChain", 450.00, 1.20, 3000, 8, 12, 20, 1, "A", "💉", None, 1, 1),
        ("SKU-COLD-002", "PureFlora Probiotic Supreme (60-ct)", "ColdChain", 38.50, 0.22, 400, 30, 45, 100, 2, "B", "💊", "SKU-COLD-003", 0, 1),
        ("SKU-COLD-003", "PureFlora Probiotic Ultra (90-ct)", "ColdChain", 52.00, 0.28, 500, 20, 35, 80, 2, "B", "💊", "SKU-COLD-002", 0, 1),
        ("SKU-COLD-004", "RapidAntigen Diagnostic Kits (25-Pk)", "ColdChain", 125.00, 0.60, 2200, 15, 25, 60, 2, "A", "🧪", None, 1, 1),
        ("SKU-COLD-005", "Organic Cold-Pressed Acai Puree 1kg", "ColdChain", 18.99, 1.05, 1500, 25, 40, 90, 3, "C", "🍇", None, 0, 1),
        ("SKU-COLD-006", "CryoGel Reusable Ice Shield Sheets", "ColdChain", 14.50, 0.75, 1100, 50, 80, 200, 1, "C", "🧊", None, 0, 1)
    ]

    for p in products:
        cursor.execute("""
        INSERT INTO products (sku, name, category, unit_price, weight_kg, volume_cm3, min_safety_stock, reorder_point, reorder_quantity, lead_time_days, abc_class, image_emoji, substitute_sku, is_fragile, is_perishable)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, p)

    # 4. Inventory Lots (Populate stock in bins)
    # Assign SKUs to appropriate bins
    sku_bin_mapping = {
        # Zone A Tech
        "SKU-TECH-001": [("BIN_A1-S1", 28, 0), ("BIN_A1-S2", 15, 0)],
        "SKU-TECH-002": [("BIN_A2-S1", 42, 0)],
        "SKU-TECH-003": [("BIN_A2-S2", 7, 0)], # Short stock for edge case demo!
        "SKU-TECH-004": [("BIN_A3-S1", 65, 0)],
        "SKU-TECH-005": [("BIN_A3-S2", 34, 0)],
        "SKU-TECH-006": [("BIN_A4-S1", 45, 0)],
        "SKU-TECH-007": [("BIN_A4-S2", 18, 0)],

        # Zone B Apparel
        "SKU-APP-001": [("BIN_B1-S1", 32, 0)],
        "SKU-APP-002": [("BIN_B1-S2", 22, 0)],
        "SKU-APP-003": [("BIN_B2-S1", 25, 0)],
        "SKU-APP-004": [("BIN_B2-S2", 19, 0)],
        "SKU-APP-005": [("BIN_B3-S1", 85, 0)],
        "SKU-APP-006": [("BIN_B3-S2", 40, 0)],

        # Zone C Industrial
        "SKU-IND-001": [("BIN_C1-S1", 14, 0)],
        "SKU-IND-002": [("BIN_C1-S2", 18, 0)],
        "SKU-IND-003": [("BIN_C2-S1", 26, 0)],
        "SKU-IND-004": [("BIN_C2-S2", 8, 0)],
        "SKU-IND-005": [("BIN_C3-S1", 35, 0)],
        "SKU-IND-006": [("BIN_C3-S2", 20, 0)],

        # Zone D Cold Chain (FEFO Expiry dates)
        "SKU-COLD-001": [("BIN_D1-S1", 12, 0, (now + datetime.timedelta(days=45)).strftime("%Y-%m-%d")),
                         ("BIN_D1-S2", 6, 0, (now + datetime.timedelta(days=12)).strftime("%Y-%m-%d"))], # Near expiry!
        "SKU-COLD-002": [("BIN_D2-S1", 50, 0, (now + datetime.timedelta(days=180)).strftime("%Y-%m-%d"))],
        "SKU-COLD-003": [("BIN_D2-S2", 30, 0, (now + datetime.timedelta(days=150)).strftime("%Y-%m-%d"))],
        "SKU-COLD-004": [("BIN_D3-S1", 24, 0, (now + datetime.timedelta(days=90)).strftime("%Y-%m-%d"))],
        "SKU-COLD-005": [("BIN_D3-S2", 35, 0, (now + datetime.timedelta(days=30)).strftime("%Y-%m-%d"))],
        "SKU-COLD-006": [("BIN_D4-S1", 95, 0, None)]
    }

    lot_counter = 1001
    for sku, bin_allocations in sku_bin_mapping.items():
        for item in bin_allocations:
            bin_id = item[0]
            qty = item[1]
            reserved = item[2]
            expiry = item[3] if len(item) > 3 else None
            rec_date = (now - datetime.timedelta(days=random.randint(1, 20))).strftime("%Y-%m-%d")
            
            cursor.execute("""
            INSERT INTO inventory_lots (sku, bin_id, lot_number, quantity_available, quantity_reserved, expiry_date, received_date, unit_cost, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (sku, bin_id, f"LOT-{lot_counter}", qty, reserved, expiry, rec_date, 50.0, "available"))

            # Update bin current_used
            cursor.execute("UPDATE bins SET current_used = current_used + ? WHERE id = ?", (qty, bin_id))
            lot_counter += 1

    # 5. Orders (Diverse realistic orders across lifecycle states)
    sample_orders = [
        # 1. VIP Rush Order with Stock Shortage Edge Case (Matches Hackathon Problem Statement!)
        {
            "id": "ORD-2026-001",
            "order_number": "WH-ORD-8801",
            "customer_name": "Apex Enterprise Labs (VIP)",
            "customer_tier": "vip",
            "priority_level": "critical",
            "priority_score": 98.5,
            "status": "created",
            "sla_deadline": (now + datetime.timedelta(hours=2)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(minutes=25)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "Express Priority Air (Same-Day)",
            "carrier": "FedEx Priority",
            "notes": "🚨 CRITICAL VIP: Requires 10 units of 4K Camera (SKU-TECH-003). Warehouse stock only has 7 units. Decision Engine must resolve!",
            "items": [
                ("SKU-TECH-003", 10), # Requested 10, only 7 available
                ("SKU-TECH-004", 4)
            ]
        },
        # 2. Standard Low Priority Order (Contender for Preemption / Shortage comparison)
        {
            "id": "ORD-2026-002",
            "order_number": "WH-ORD-8802",
            "customer_name": "Urban Gadgets Retail",
            "customer_tier": "standard",
            "priority_level": "low",
            "priority_score": 35.0,
            "status": "created",
            "sla_deadline": (now + datetime.timedelta(hours=48)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=2)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "Standard Ground",
            "carrier": "UPS Ground",
            "notes": "Standard ground order for restocking showroom.",
            "items": [
                ("SKU-TECH-003", 5),
                ("SKU-TECH-001", 3)
            ]
        },
        # 3. Gold Tier Express Order - Tech & Apparel
        {
            "id": "ORD-2026-003",
            "order_number": "WH-ORD-8803",
            "customer_name": "Nordic Active Outfitters",
            "customer_tier": "gold",
            "priority_level": "high",
            "priority_score": 84.0,
            "status": "allocated",
            "sla_deadline": (now + datetime.timedelta(hours=4)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=1)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "BlueDart Express",
            "carrier": "BlueDart",
            "notes": "High priority sports team expedition pack.",
            "items": [
                ("SKU-APP-001", 4),
                ("SKU-APP-004", 2),
                ("SKU-TECH-005", 2)
            ]
        },
        # 4. In Picking Wave - Active Order
        {
            "id": "ORD-2026-004",
            "order_number": "WH-ORD-8804",
            "customer_name": "BioHealth Clinical Research",
            "customer_tier": "vip",
            "priority_level": "critical",
            "priority_score": 95.0,
            "status": "picking",
            "sla_deadline": (now + datetime.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=1, minutes=30)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "ColdChain Express Air",
            "carrier": "DHL ColdChain",
            "notes": "Temperature-controlled transport pack.",
            "items": [
                ("SKU-COLD-001", 2),
                ("SKU-COLD-004", 3)
            ]
        },
        # 5. In Packing Station - Ready for scale & volumetric check
        {
            "id": "ORD-2026-005",
            "order_number": "WH-ORD-8805",
            "customer_name": "Titan Build & Construct",
            "customer_tier": "gold",
            "priority_level": "high",
            "priority_score": 80.0,
            "status": "packing",
            "sla_deadline": (now + datetime.timedelta(hours=5)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=2, minutes=10)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "Heavy Freight Logistics",
            "carrier": "DHL Freight",
            "notes": "Contractor site delivery.",
            "items": [
                ("SKU-IND-001", 2),
                ("SKU-IND-003", 1)
            ]
        },
        # 6. Quality Checked & Ready for Dispatch
        {
            "id": "ORD-2026-006",
            "order_number": "WH-ORD-8806",
            "customer_name": "Metro High-Tech Supplies",
            "customer_tier": "standard",
            "priority_level": "medium",
            "priority_score": 60.0,
            "status": "qc_passed",
            "sla_deadline": (now + datetime.timedelta(hours=8)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "Standard Ground",
            "carrier": "FedEx Ground",
            "assigned_dock": "DOCK-02",
            "notes": "Passed weight check. Awaiting scheduled carrier pickup at Dock 2.",
            "items": [
                ("SKU-TECH-001", 2),
                ("SKU-TECH-006", 4)
            ]
        },
        # 7. Dispatched Order with Live Tracking
        {
            "id": "ORD-2026-007",
            "order_number": "WH-ORD-8807",
            "customer_name": "Global Wellness Pharmacy",
            "customer_tier": "gold",
            "priority_level": "high",
            "priority_score": 78.0,
            "status": "dispatched",
            "sla_deadline": (now + datetime.timedelta(hours=12)).strftime("%Y-%m-%d %H:%M:%S"),
            "created_at": (now - datetime.timedelta(hours=5)).strftime("%Y-%m-%d %H:%M:%S"),
            "shipping_method": "Express ColdChain",
            "carrier": "DHL Express",
            "assigned_dock": "DOCK-04",
            "tracking_number": "TRK-DHL-9948201-X",
            "dispatched_at": (now - datetime.timedelta(minutes=45)).strftime("%Y-%m-%d %H:%M:%S"),
            "notes": "In transit to regional distribution hub.",
            "items": [
                ("SKU-COLD-002", 6),
                ("SKU-COLD-006", 10)
            ]
        }
    ]

    for ord_data in sample_orders:
        cursor.execute("""
        INSERT INTO orders (id, order_number, customer_name, customer_tier, priority_level, priority_score, status, sla_deadline, created_at, shipping_method, carrier, assigned_dock, tracking_number, notes, dispatched_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            ord_data["id"], ord_data["order_number"], ord_data["customer_name"],
            ord_data["customer_tier"], ord_data["priority_level"], ord_data["priority_score"],
            ord_data["status"], ord_data["sla_deadline"], ord_data["created_at"],
            ord_data["shipping_method"], ord_data.get("carrier"), ord_data.get("assigned_dock"),
            ord_data.get("tracking_number"), ord_data.get("notes"), ord_data.get("dispatched_at")
        ))

        for item_sku, qty in ord_data["items"]:
            alloc_qty = qty if ord_data["status"] not in ["created", "on_hold"] else 0
            picked_qty = qty if ord_data["status"] in ["picked", "packing", "packed", "qc_passed", "dispatched", "delivered"] else 0
            packed_qty = qty if ord_data["status"] in ["packed", "qc_passed", "dispatched", "delivered"] else 0

            cursor.execute("""
            INSERT INTO order_items (order_id, sku, quantity_requested, quantity_allocated, quantity_picked, quantity_packed, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (ord_data["id"], item_sku, qty, alloc_qty, picked_qty, packed_qty, ord_data["status"]))

    # 6. Sample Active Pick Wave
    wave_id = "WAVE-2026-001"
    cursor.execute("""
    INSERT INTO pick_waves (id, wave_number, zone_id, status, created_at, picker_id, total_items, picked_items, estimated_distance_m, optimized_route_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        wave_id, "WAVE-01-TECH", "ZONE_A", "in_progress",
        (now - datetime.timedelta(minutes=20)).strftime("%Y-%m-%d %H:%M:%S"),
        "Picker-Alex #4", 5, 2, 84.5,
        '["BIN_A1-S1", "BIN_A2-S1", "BIN_A3-S2", "BIN_A4-S1"]'
    ))

    # Tasks for this wave
    cursor.execute("""
    INSERT INTO pick_tasks (wave_id, order_id, sku, bin_id, quantity_to_pick, quantity_picked, sequence_order, status)
    VALUES 
    (?, 'ORD-2026-004', 'SKU-COLD-001', 'BIN_D1-S2', 2, 2, 1, 'picked'),
    (?, 'ORD-2026-004', 'SKU-COLD-004', 'BIN_D3-S1', 3, 0, 2, 'pending')
    """, (wave_id, wave_id))

    # 7. Initial Exceptions (Demonstrating Exception Command Center)
    cursor.execute("""
    INSERT INTO exceptions (id, exception_type, severity, status, order_id, sku, bin_id, description, reported_by, reported_at, ai_recommendation, ai_action_taken)
    VALUES
    ('EXC-001', 'damaged_item', 'high', 'open', 'ORD-2026-003', 'SKU-TECH-001', 'BIN_A1-S1', 
     'Package seal ripped and plastic casing cracked during pick attempt.', 'Picker-Alex',
     ?, 'Lock damaged unit into BIN_Q1 quarantine, re-route picker to backup lot in BIN_A1-S2, and auto-generate Supplier RMA ticket.', NULL),
    ('EXC-002', 'expiry_risk', 'medium', 'open', NULL, 'SKU-COLD-001', 'BIN_D1-S2',
     'Lot LOT-1020 has 12 days remaining before expiration threshold. FEFO priority required.', 'Inventory Sentinel AI',
     ?, 'Prioritize allocation of this lot for immediate outgoing orders before LOT-1019.', 'FEFO allocation rule activated')
    """, (
        (now - datetime.timedelta(minutes=40)).strftime("%Y-%m-%d %H:%M:%S"),
        (now - datetime.timedelta(hours=3)).strftime("%Y-%m-%d %H:%M:%S")
    ))

    # 8. Purchase Orders (Restocking pipeline)
    cursor.execute("""
    INSERT INTO purchase_orders (id, po_number, supplier_name, sku, quantity, status, order_date, expected_delivery, destination_bin_id)
    VALUES
    ('PO-2026-101', 'PO-SUPP-901', 'UltraVision Tech Optix Corp', 'SKU-TECH-003', 50, 'in_transit', 
     ?, ?, 'BIN_A2-S2'),
    ('PO-2026-102', 'PO-SUPP-902', 'MaxTorque Industrial Tools Ltd', 'SKU-IND-001', 30, 'ordered',
     ?, ?, 'BIN_C1-S1')
    """, (
        (now - datetime.timedelta(days=2)).strftime("%Y-%m-%d"),
        (now + datetime.timedelta(days=1)).strftime("%Y-%m-%d"),
        (now - datetime.timedelta(days=1)).strftime("%Y-%m-%d"),
        (now + datetime.timedelta(days=3)).strftime("%Y-%m-%d")
    ))

    # 9. Initial Activity Logs
    logs = [
        ("decision", "ai_decision", "SLA Priority Matrix Initialized", "Autonomous prioritization scoring engine active for 7 active order queues.", json.dumps({"active_rules": ["VIP_BOOST", "SLA_CUTOFF_URGENCY", "FEFO_EXPIRY_FIRST"]})),
        ("inventory", "warning", "Low Stock Alert: 4K Camera (SKU-TECH-003)", "Available inventory: 7 units. Reorder point threshold: 15 units. Reorder PO-2026-101 already in transit.", json.dumps({"sku": "SKU-TECH-003", "available": 7, "threshold": 15})),
        ("exception", "warning", "Damaged Item Reported in BIN_A1-S1", "Picker-Alex flagged damaged casing on ProSound Headphone unit during pick wave.", json.dumps({"bin": "BIN_A1-S1", "item": "SKU-TECH-001"}))
    ]

    for cat, lvl, title, det, meta in logs:
        cursor.execute("""
        INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
        VALUES (?, ?, ?, ?, ?, ?)
        """, (now.strftime("%Y-%m-%d %H:%M:%S"), cat, lvl, title, det, meta))

    conn.commit()
    conn.close()
    print("Realistic sample data seeded successfully into database.")

if __name__ == "__main__":
    seed_sample_data()
