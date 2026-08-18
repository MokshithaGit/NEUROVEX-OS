# 🧠 NEUROVEX™ OS — Autonomous Neural Intralogistics & Spatial Digital Twin Platform

> **Platform Version**: `v3.8 QUANTUM PRO`  
> **Core Focus**: *Autonomous Decision Intelligence, 2D/3D Spatial Digital Twin, Dijkstra-TSP Pick-Path Optimization, Edge YOLOv10 Vision, and Closed-Loop Exception Healing.*

---

## 🌟 Executive Summary & The Competitive Twist

Standard warehouse management systems merely record and display static data. **NEUROVEX™ OS** is built with an **Autonomous Neural Decision Intelligence Engine** that actively makes optimal operational decisions when conflicts, shortages, or disruptions occur.

### 🧠 The Hackathon Dilemma & How NEUROVEX Solves It:
> **Problem**: An urgent VIP order requires 10 units of 4K Camera (`SKU-TECH-003`), but only 7 units are physically available in the warehouse. A lower-priority standard order also needs 5 units. *What should the system do?*

#### ⚖️ NEUROVEX Decision Matrix:
1. **Naive FIFO (Traditional Warehouse)**: Fulfills the standard order first. Result: VIP customer breaches 2-hour SLA, incurring an estimated $1,800 contract breach penalty and churn risk.
2. **Proportional Split**: Allocates 4 units to VIP, 3 units to Standard. Result: Both shipments arrive incomplete.
3. **NEUROVEX Autonomous Optimal Resolution**:
   - **Priority Preemption**: Preempts 100% of available units (7 units) for the Urgent VIP Order as **Split Shipment #1**, dispatched immediately via Same-Day Express Air (preventing SLA breach).
   - **PO Synchronization**: Auto-binds the remaining 3 units of the VIP order to incoming `PO-2026-101` (arriving tomorrow morning).
   - **Low-Impact Backorder Queue**: Places the Standard Ground order on a 24h backorder schedule with zero customer penalty, scheduled for immediate cross-dock pick upon dock delivery.
   - **Financial Protection**: Eliminates $1,800 SLA penalties and preserves VIP account lifetime value.

---

## 🚀 Key Modules & Capabilities

### 1. 🌐 Mission Command HUD (Live Executive Operations)
- Continuous telemetry monitoring, multi-order SLA scoring matrix, and real-time edge intelligence.
- Live Telemetry Ticker across top (Conveyor velocity, Neural routing latency, OTIF accuracy, Active AGVs).

### 2. 🧠 Disruption Sandbox ("What-If" Simulator)
- Interactive sandbox with pre-configured edge cases:
  - **Scenario 1**: Urgent Order Stock Shortage vs Standard Order Preemption ($1,800 saved).
  - **Scenario 2**: Damaged Item Discovery during active pick wave with autonomous reroute & Supplier RMA logging ($420 saved).
  - **Scenario 3**: Cold Chain Perishable Expiry (FEFO) rebalancing to prevent $2,700 life-science write-off.
  - **Scenario 4**: 10-Order Rush Hour Surge with multi-dimensional dynamic SLA scoring.
- **Explainable AI (XAI)** rationale logs and 1-click execution.

### 3. 🗺️ Spatial Digital Twin & Live Pick-Path Router
- High-detail floor canvas featuring 4 climate zones (Tech Cleanroom 21°C, Apparel 23°C, Heavy Industrial 22°C, Deep Freeze Cryo -80°C to 4°C), Quarantine Bay, Packing Line, and 4 Dispatch Bays.
- **Shortest Path Visualizer**: Dijkstra & Traveling Salesperson Problem (TSP) heuristic algorithm generating optimal aisle routes, waypoint animations, total distance in meters, and estimated time saved.
- **Dynamic Heatmaps**: Storage Capacity Density, SKU Velocity (ABC Hot-Zones), and Thermal Gradient.

### 4. 👷 Rugged Handheld RF Picker Terminal Simulator
- Rugged mobile terminal UI for warehouse floor pickers.
- Step-by-step picking guide with Aisle, Rack, and Shelf coordinates.
- **Interactive Laser Barcode Scanner Simulator** with animated red beam and scan audio verification.
- 1-click **"Report Damage at Bin"** button to flag issues on the spot.

### 5. 📦 Volumetric Packing & Digital Weigh Scale Station
- **Smart Volumetric Box Recommendation**: Selects optimal carton size based on SKU dimensions, volume, and dunnage.
- **Digital Weigh Scale Simulator**: Live 7-segment digital display comparing theoretical BOM weight against physical scale reading with $\pm 5\%$ tolerance verification.
- **Printable Shipping Manifest & Scannable Thermal Label Modal**.

### 6. 👁️ Edge Computer Vision & AI Defect Scanner
- 4 High-Definition CCTV feeds with real-time YOLOv10 object detection bounding boxes, defect identification (crushed boxes, barcode reads, safety PPE compliance).
- Live Frame Capture & Neural Inference breakdown.

### 7. ⚠️ Exception & Discrepancy Command Center
- Closed-loop `"Exception → Decision → Resolution"` workflow.
- Auto-transfers damaged items to **BIN_Q1 Quarantine Bay** and generates Supplier RMA tickets.

### 8. 📊 Multi-Zone Smart Inventory Matrix & DOI
- Real-time stock monitor with **ABC Velocity Analysis** and **Days of Inventory (DOI)** countdown: $DOI = \frac{\text{Current Stock}}{\text{Daily Velocity}}$.
- 1-click Inbound PO Restock receipt.

### 9. 📈 Predictive Demand & Supply Chain Forecasting
- LSTM / Prophet demand depletion curves, stockout risk index, and 1-click PO transmission.

### 10. 🚚 Dispatch Docks & Logistics Fleet
- 4 Dedicated Carrier Bays (FedEx Priority, DHL Express, BlueDart, UPS Ground) with scheduled departure countdowns.

---

## 💻 Tech Stack

- **Backend**: Python, Flask, SQLite3, REST API, Server-Sent Events (SSE).
- **Frontend**: Vanilla HTML5, Modern CSS3 (Glassmorphism, HSL Design Tokens, Responsive Grid), Web Audio API Synthesizer, ES6+ JavaScript.
- **Algorithms**: Dijkstra / Nearest-Neighbor TSP Pick-Path Optimizer, Multi-Criteria SLA Scoring, FEFO/FIFO Inventory Allocator, Volumetric Carton Box Pack Calculator.

---

## 🏃 Quick Start / How to Run

### Step 1: Start the Platform
```bash
python run.py
```

### Step 2: Open in Browser
Navigate to:
```
http://localhost:5000
```
