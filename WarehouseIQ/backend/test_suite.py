"""
WarehouseIQ Automated Verification Test Suite
Tests SQLite DB, sample data, decision engine, pathfinding, and inventory operations.
"""

import sys
import os
import unittest
import json

# Add backend directory to sys.path
sys.path.insert(0, os.path.dirname(__file__))

from database import init_db, get_db_connection
from sample_data import seed_sample_data
from decision_engine import DecisionEngine
from pathfinding import WarehouseRouter
from inventory_engine import InventoryEngine
from simulation import WarehouseSimulator

class TestWarehouseIQ(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        print("\n--- Initializing WarehouseIQ Test Suite ---")
        seed_sample_data()

    def test_database_seeding(self):
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT COUNT(*) as c FROM products")
        self.assertGreaterEqual(cursor.fetchone()["c"], 20, "Should have at least 20 SKUs")

        cursor.execute("SELECT COUNT(*) as c FROM bins")
        self.assertGreaterEqual(cursor.fetchone()["c"], 30, "Should have at least 30 Bins")

        cursor.execute("SELECT COUNT(*) as c FROM orders")
        self.assertGreaterEqual(cursor.fetchone()["c"], 7, "Should have sample orders")
        
        conn.close()
        print("[OK] Database seeding verified.")

    def test_decision_priority_scoring(self):
        # VIP Express order should score higher than standard ground
        vip_score = DecisionEngine.calculate_priority_score("vip", "2026-08-18 13:00:00", 600.0, "Express Air")
        std_score = DecisionEngine.calculate_priority_score("standard", "2026-08-20 18:00:00", 50.0, "Standard Ground")
        
        self.assertGreater(vip_score, std_score, "VIP score must exceed Standard score")
        self.assertGreaterEqual(vip_score, 80.0, "VIP express score should be >= 80")
        print(f"[OK] Priority Scoring verified (VIP: {vip_score}, Standard: {std_score}).")

    def test_stock_shortage_resolution_scenario(self):
        result = DecisionEngine.resolve_stock_shortage_conflict("ORD-2026-001", "ORD-2026-002", "SKU-TECH-003")
        self.assertIn("evaluated_strategies", result)
        self.assertEqual(len(result["evaluated_strategies"]), 3)
        self.assertTrue(result["evaluated_strategies"][2]["is_selected"])
        print("[OK] Stock Shortage Resolution Decision Matrix verified.")

    def test_pathfinding_optimization(self):
        bins = ["BIN_A1-S1", "BIN_A2-S2", "BIN_B1-S1", "BIN_C2-S1"]
        route = WarehouseRouter.optimize_pick_route(bins)
        
        self.assertGreater(route["total_distance_m"], 0)
        self.assertEqual(len(route["ordered_bins"]), 4)
        self.assertGreater(len(route["coordinates_path"]), 4)
        print(f"[OK] Pick-Path Router verified ({route['total_distance_m']}m, {route['estimated_time_formatted']}).")

    def test_inventory_and_po_flow(self):
        summary = InventoryEngine.get_inventory_summary()
        self.assertIn("products", summary)
        self.assertGreater(summary["total_skus"], 0)
        
        # Test PO creation
        po_res = InventoryEngine.create_purchase_order("SKU-TECH-003", 25)
        self.assertEqual(po_res["status"], "success")

        # Test PO receiving
        rec_res = InventoryEngine.receive_purchase_order(po_res["po_id"])
        self.assertEqual(rec_res["status"], "success")
        print("[OK] Inventory Health & PO Restock Flow verified.")

    def test_exception_resolution(self):
        res = DecisionEngine.resolve_exception_autonomously("EXC-001")
        self.assertEqual(res["status"], "success")
        print("[OK] Autonomous Exception Resolution verified.")

if __name__ == "__main__":
    unittest.main()
