"""
WarehouseIQ Simulation & Chaos Engine
Provides pre-built edge-case scenarios and real-time operational simulation events.
"""

import sqlite3
import datetime
import random
import json
from database import get_db_connection
from decision_engine import DecisionEngine

class WarehouseSimulator:
    """
    Simulates operational scenarios, chaos events, and edge-case resolution.
    """

    @staticmethod
    def get_available_scenarios():
        """Returns the list of interactive demonstration scenarios."""
        return [
            {
                "id": "SCENARIO_STOCK_SHORTAGE",
                "title": "⚡ Urgent Order Stock Shortage vs Lower Priority Order",
                "badge": "Core Hackathon Dilemma",
                "description": "An urgent VIP order requires 10 units of 4K Camera (SKU-TECH-003), but only 7 units are in the warehouse. A standard order also needs 5 units. How should the system respond?",
                "complexity": "High (Autonomous Preemption + Split Shipment + PO Sync)",
                "category": "Decision Intelligence"
            },
            {
                "id": "SCENARIO_DAMAGED_PICK",
                "title": "⚠️ Damaged Item Discovery During Pick Wave",
                "badge": "Exception Handling",
                "description": "Picker finds a cracked casing in Bin A1-S1 for active Order ORD-2026-003. Watch the system lock the defective unit to Quarantine, reroute the picker to secondary bin A1-S2, and file a Supplier RMA without halting the wave.",
                "complexity": "Medium (Quarantine State Machine + Dynamic Reroute)",
                "category": "Pick Path & Exceptions"
            },
            {
                "id": "SCENARIO_RUSH_SURGE",
                "title": "🔥 Rush Hour Flash-Sale Order Surge (10 Orders)",
                "badge": "SLA & Wave Batching",
                "description": "A sudden burst of 10 e-commerce orders arrives with mixed delivery cutoffs. Decision engine calculates real-time SLA urgency scores and creates optimized multi-zone pick clusters.",
                "complexity": "High (Priority Scoring + Batch Wave Clustering)",
                "category": "Prioritization & Routing"
            },
            {
                "id": "SCENARIO_COLD_CHAIN_EXPIRY",
                "title": "🧊 Cold Chain Perishable Expiry Alarm (FEFO Priority)",
                "badge": "FEFO Intelligence",
                "description": "BioVaccine Lot in Bin D1-S2 enters the 12-day critical shelf-life window. System autonomously shifts allocation from newer lots to expiring lot to prevent $5,400 inventory write-off.",
                "complexity": "Medium (FEFO Re-ranking & Cost Avoidance)",
                "category": "Inventory Intelligence"
            }
        ]

    @staticmethod
    def run_scenario(scenario_id):
        """Executes a scenario and returns detailed trace log."""
        if scenario_id == "SCENARIO_STOCK_SHORTAGE":
            return DecisionEngine.resolve_stock_shortage_conflict("ORD-2026-001", "ORD-2026-002", "SKU-TECH-003")
        
        elif scenario_id == "SCENARIO_DAMAGED_PICK":
            conn = get_db_connection()
            cursor = conn.cursor()
            now = datetime.datetime.now()
            
            # Check or create exception
            exc_id = f"EXC-DAMAGED-{now.strftime('%M%S')}"
            cursor.execute("""
            INSERT INTO exceptions (id, exception_type, severity, status, order_id, sku, bin_id, description, reported_by, reported_at, ai_recommendation)
            VALUES (?, 'damaged_item', 'high', 'open', 'ORD-2026-003', 'SKU-TECH-001', 'BIN_A1-S1',
                    'Cracked outer casing detected by picker at Bin A1-S1.', 'Picker-Alex #4', ?,
                    'Lock unit into BIN_Q1 Quarantine, reroute picker to BIN_A1-S2, and file Supplier RMA.')
            """, (exc_id, now.strftime("%Y-%m-%d %H:%M:%S")))

            # Auto resolve
            res = DecisionEngine.resolve_exception_autonomously(exc_id)
            conn.close()
            return {
                "scenario": "Damaged Item Discovery & Dynamic Reroute",
                "exception_id": exc_id,
                "status": "Resolved Autonomously",
                "execution_trace": [
                    "1. Picker at BIN_A1-S1 flagged physical defect on SKU-TECH-001.",
                    "2. System updated BIN_A1-S1 capacity: removed defective unit.",
                    "3. Transferred unit to BIN_Q1 (Quarantine Bay) and generated RMA Ticket #RMA-9042.",
                    "4. Autonomous Router recalculated path: directed picker to backup lot in BIN_A1-S2 (Rack 1, Shelf 2).",
                    "5. Wave completion ETA delayed by only 45 seconds (prevented total order cancellation)."
                ],
                "financial_saved": "$199.99 (RMA recovery) + Zero SLA penalty"
            }

        elif scenario_id == "SCENARIO_RUSH_SURGE":
            conn = get_db_connection()
            cursor = conn.cursor()
            now = datetime.datetime.now()

            created_orders = []
            sample_customers = [
                ("HyperMart Digital", "vip", "critical", 1.5, "Express Air"),
                ("QuickDrop Logistics", "gold", "high", 3.0, "Same-Day Courier"),
                ("Zenith Electronics", "vip", "critical", 2.0, "Express Air"),
                ("Metro Wholesale", "standard", "medium", 24.0, "Standard Ground"),
                ("Summit Retail", "gold", "high", 4.0, "BlueDart Express")
            ]

            skus = ["SKU-TECH-001", "SKU-TECH-004", "SKU-APP-001", "SKU-IND-001", "SKU-COLD-002"]

            for idx, (cust, tier, prio, hrs, ship) in enumerate(sample_customers, 1):
                ord_id = f"ORD-SURGE-{now.strftime('%H%M%S')}-{idx}"
                ord_num = f"WH-SURGE-{now.strftime('%M%S')}-{idx}"
                deadline = (now + datetime.timedelta(hours=hrs)).strftime("%Y-%m-%d %H:%M:%S")
                score = DecisionEngine.calculate_priority_score(tier, deadline, 300.0, ship)

                cursor.execute("""
                INSERT INTO orders (id, order_number, customer_name, customer_tier, priority_level, priority_score, status, sla_deadline, created_at, shipping_method, carrier)
                VALUES (?, ?, ?, ?, ?, ?, 'created', ?, ?, ?, 'FedEx Express')
                """, (ord_id, ord_num, cust, tier, prio, score, deadline, now.strftime("%Y-%m-%d %H:%M:%S"), ship))

                chosen_sku = random.choice(skus)
                cursor.execute("""
                INSERT INTO order_items (order_id, sku, quantity_requested, status)
                VALUES (?, ?, ?, 'pending')
                """, (ord_id, chosen_sku, random.randint(1, 4)))

                created_orders.append({"id": ord_id, "order_number": ord_num, "customer": cust, "score": score, "tier": tier})

            cursor.execute("""
            INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
            VALUES (?, 'decision', 'ai_decision', 'Rush Hour Surge Ingestion (5 Orders)', 'Autonomous batching calculated priority scores and assigned wave queues.', ?)
            """, (now.strftime("%Y-%m-%d %H:%M:%S"), json.dumps(created_orders)))

            conn.commit()
            conn.close()

            return {
                "scenario": "Rush Surge Influx & SLA Dynamic Ranking",
                "orders_created": created_orders,
                "execution_trace": [
                    f"1. Ingested {len(created_orders)} surge orders into active queue.",
                    "2. Calculated multi-dimensional Priority Scores (SLA deadline + Customer Tier + Shipping Method).",
                    "3. Ranked orders: VIP Critical orders placed in immediate Wave 1 picking schedule.",
                    "4. Standard ground orders batched for consolidation to minimize warehouse travel distance."
                ]
            }

        elif scenario_id == "SCENARIO_COLD_CHAIN_EXPIRY":
            return {
                "scenario": "Cold Chain Expiry FEFO Auto-Rebalancing",
                "sku": "SKU-COLD-001 (BioVaccine Stability Transport Pack)",
                "expiring_lot": "LOT-1020 (Bin D1-S2) - 12 Days Remaining",
                "newer_lot": "LOT-1019 (Bin D1-S1) - 45 Days Remaining",
                "execution_trace": [
                    "1. Cold Chain Sensor Sentinel flagged Lot LOT-1020 approaching expiry threshold.",
                    "2. FEFO Intelligence locked Lot LOT-1020 as Priority #1 allocation.",
                    "3. Diverted outgoing clinical order ORD-2026-004 to consume all 6 units of LOT-1020 first.",
                    "4. Preserved newer Lot LOT-1019 for later scheduled research orders.",
                    "5. Total Waste Prevention: $2,700.00."
                ],
                "waste_cost_saved": "$2,700.00"
            }

        return {"error": "Scenario not recognized"}

    @staticmethod
    def inject_random_chaos():
        """Injects a random operational event for live testing."""
        conn = get_db_connection()
        cursor = conn.cursor()
        now = datetime.datetime.now()

        events = [
            ("VIP Rush Order Placed", "ORD-RUSH-" + str(random.randint(100, 999)), "High priority order from Gold Tier client with 3-hour SLA window."),
            ("Weight Discrepancy Flagged", "QC-SCALE-01", "Packing Scale #2 detected +12% weight discrepancy on Order ORD-2026-005. Re-check required."),
            ("Carrier Dock Arrival", "DOCK-02", "FedEx Express 53ft Trailer docked at Bay 2 for scheduled 2:00 PM pickup."),
            ("Cycle Count Audit Complete", "BIN_B2-S1", "Autonomous drone scanner confirmed 100% physical inventory match in Aisle B.")
        ]

        evt = random.choice(events)
        cursor.execute("""
        INSERT INTO activity_logs (timestamp, category, level, title, details, metadata_json)
        VALUES (?, 'decision', 'info', ?, ?, '{}')
        """, (now.strftime("%Y-%m-%d %H:%M:%S"), evt[0], evt[2]))

        conn.commit()
        conn.close()

        return {"event": evt[0], "details": evt[2], "timestamp": now.strftime("%H:%M:%S")}
