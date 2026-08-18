"""
WarehouseIQ Database Module
Handles SQLite schema definition, connection management, and table setup.
"""

import sqlite3
import os
import json
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "warehouseiq.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn

def init_db(reset=False):
    """Initializes the database schema."""
    if reset and os.path.exists(DB_PATH):
        try:
            os.remove(DB_PATH)
        except Exception as e:
            print(f"Warning removing db: {e}")

    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. Warehouse Zones & Bins
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS zones (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        color TEXT NOT NULL,
        description TEXT
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS bins (
        id TEXT PRIMARY KEY,
        zone_id TEXT NOT NULL,
        aisle TEXT NOT NULL,
        rack INTEGER NOT NULL,
        shelf INTEGER NOT NULL,
        bin_code TEXT NOT NULL UNIQUE,
        x_coord REAL NOT NULL,
        y_coord REAL NOT NULL,
        max_capacity INTEGER NOT NULL DEFAULT 100,
        current_used INTEGER NOT NULL DEFAULT 0,
        is_quarantine BOOLEAN DEFAULT 0,
        is_active BOOLEAN DEFAULT 1,
        temperature_control TEXT DEFAULT 'ambient',
        FOREIGN KEY (zone_id) REFERENCES zones(id)
    );
    """)

    # 2. Products / SKUs
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS products (
        sku TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        unit_price REAL NOT NULL,
        weight_kg REAL NOT NULL,
        volume_cm3 REAL NOT NULL,
        min_safety_stock INTEGER NOT NULL DEFAULT 10,
        reorder_point INTEGER NOT NULL DEFAULT 15,
        reorder_quantity INTEGER NOT NULL DEFAULT 50,
        lead_time_days INTEGER NOT NULL DEFAULT 3,
        abc_class TEXT NOT NULL DEFAULT 'B',
        image_emoji TEXT DEFAULT '📦',
        substitute_sku TEXT,
        is_fragile BOOLEAN DEFAULT 0,
        is_perishable BOOLEAN DEFAULT 0
    );
    """)

    # 3. Inventory Stock Lots (FIFO/FEFO support)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS inventory_lots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sku TEXT NOT NULL,
        bin_id TEXT NOT NULL,
        lot_number TEXT NOT NULL,
        quantity_available INTEGER NOT NULL,
        quantity_reserved INTEGER NOT NULL DEFAULT 0,
        expiry_date TEXT,
        received_date TEXT NOT NULL,
        unit_cost REAL NOT NULL,
        status TEXT DEFAULT 'available', -- available, quarantine, damaged, reserved
        FOREIGN KEY (sku) REFERENCES products(sku),
        FOREIGN KEY (bin_id) REFERENCES bins(id)
    );
    """)

    # 4. Orders & Order Items
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        order_number TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        customer_tier TEXT NOT NULL DEFAULT 'standard', -- vip, express, gold, standard
        priority_level TEXT NOT NULL DEFAULT 'medium',   -- critical, high, medium, low
        priority_score REAL NOT NULL DEFAULT 50.0,
        status TEXT NOT NULL DEFAULT 'created', 
        -- created, allocated, partially_allocated, picking, picked, packing, packed, qc_passed, dispatched, delivered, on_hold, backordered
        sla_deadline TEXT NOT NULL,
        created_at TEXT NOT NULL,
        shipping_method TEXT NOT NULL DEFAULT 'Standard Ground',
        assigned_dock TEXT,
        tracking_number TEXT,
        carrier TEXT,
        notes TEXT,
        allocated_at TEXT,
        picked_at TEXT,
        packed_at TEXT,
        dispatched_at TEXT
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL,
        sku TEXT NOT NULL,
        quantity_requested INTEGER NOT NULL,
        quantity_allocated INTEGER NOT NULL DEFAULT 0,
        quantity_picked INTEGER NOT NULL DEFAULT 0,
        quantity_packed INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'pending', -- pending, allocated, short, substituted, picked, packed
        allocated_bin_id TEXT,
        allocated_lot_id INTEGER,
        is_substituted BOOLEAN DEFAULT 0,
        original_sku TEXT,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (sku) REFERENCES products(sku)
    );
    """)

    # 5. Pick Waves & Pick Tasks
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS pick_waves (
        id TEXT PRIMARY KEY,
        wave_number TEXT NOT NULL UNIQUE,
        zone_id TEXT,
        status TEXT NOT NULL DEFAULT 'planned', -- planned, in_progress, completed
        created_at TEXT NOT NULL,
        completed_at TEXT,
        picker_id TEXT,
        total_items INTEGER DEFAULT 0,
        picked_items INTEGER DEFAULT 0,
        estimated_distance_m REAL DEFAULT 0.0,
        optimized_route_json TEXT
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS pick_tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wave_id TEXT NOT NULL,
        order_id TEXT NOT NULL,
        sku TEXT NOT NULL,
        bin_id TEXT NOT NULL,
        lot_id INTEGER,
        quantity_to_pick INTEGER NOT NULL,
        quantity_picked INTEGER NOT NULL DEFAULT 0,
        sequence_order INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'pending', -- pending, picking, picked, skipped, exception
        picked_at TEXT,
        FOREIGN KEY (wave_id) REFERENCES pick_waves(id) ON DELETE CASCADE,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (sku) REFERENCES products(sku),
        FOREIGN KEY (bin_id) REFERENCES bins(id)
    );
    """)

    # 6. Exceptions & Resolution Hub
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS exceptions (
        id TEXT PRIMARY KEY,
        exception_type TEXT NOT NULL, -- damaged_item, missing_item, stock_shortage, weight_discrepancy, dock_delay, expiry_risk
        severity TEXT NOT NULL DEFAULT 'medium', -- critical, high, medium, low
        status TEXT NOT NULL DEFAULT 'open', -- open, resolving, resolved, escalated
        order_id TEXT,
        sku TEXT,
        bin_id TEXT,
        lot_id INTEGER,
        description TEXT NOT NULL,
        reported_by TEXT NOT NULL DEFAULT 'System',
        reported_at TEXT NOT NULL,
        ai_recommendation TEXT,
        ai_action_taken TEXT,
        resolved_at TEXT,
        resolved_by TEXT
    );
    """)

    # 7. Purchase Orders / Restocking
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS purchase_orders (
        id TEXT PRIMARY KEY,
        po_number TEXT NOT NULL UNIQUE,
        supplier_name TEXT NOT NULL,
        sku TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'ordered', -- ordered, in_transit, received, cancelled
        order_date TEXT NOT NULL,
        expected_delivery TEXT NOT NULL,
        received_date TEXT,
        destination_bin_id TEXT,
        FOREIGN KEY (sku) REFERENCES products(sku)
    );
    """)

    # 8. Activity & Decision Audit Log
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS activity_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TEXT NOT NULL,
        category TEXT NOT NULL, -- decision, allocation, pick, pack, dispatch, exception, inventory
        level TEXT NOT NULL DEFAULT 'info', -- info, success, warning, error, ai_decision
        title TEXT NOT NULL,
        details TEXT,
        metadata_json TEXT
    );
    """)

    conn.commit()
    conn.close()
    print("Database schema initialized successfully.")

if __name__ == "__main__":
    init_db(reset=True)
