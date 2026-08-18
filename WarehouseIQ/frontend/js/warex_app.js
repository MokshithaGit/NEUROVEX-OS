/**
 * WAREX AI — Complete Autonomous Warehouse Operations Runtime
 */

// Procedural Web Audio Engine
class ProceduralAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }
  getContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  click() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  }
  scannerBeep() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(2600, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
  }
  alertCritical() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(440, now + 0.12);
      osc.frequency.setValueAtTime(880, now + 0.24);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.46);
    } catch (e) {}
  }
  aiRecommend() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        gain.gain.setValueAtTime(0.06, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.36);
      });
    } catch (e) {}
  }
  success() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const chord = [440, 554.37, 659.25, 880];
      const now = ctx.currentTime;
      chord.forEach(freq => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
      });
    } catch (e) {}
  }
}

const sound = new ProceduralAudio();

// Central Reactive State
const state = {
  activeTab: 'dashboard',
  simulationRunning: true,
  simSpeed: 1,
  selectedBinId: 'BIN_A2',
  selectedEquipmentId: 'EQ-AGV-01',
  viewMode: 'STANDARD',
  activeCameraId: 'CAM-01-DOCK',
  alertsFilter: 'ALL',
  selectedAnomalyId: 'ANOM-2026-001',
  forecastingTimeframe: '30D',
  forecastingSku: 'SKU-TECH-003',
  inventoryZone: 'ALL',
  inventoryAbc: 'ALL',
  inventorySearch: '',

  // Data
  notifications: [
    {
      id: 'ALT-2026-001',
      title: 'Urgent Stock Conflict on VIP Wave',
      message: 'Order #ORD-9901 (Tesla Corp) requires 10x SKU-TECH-003. Available: 7. 3 units allocated from Standard Order #ORD-9884 to prevent $1,800 SLA breach.',
      type: 'CRITICAL',
      priority: 'CRITICAL',
      timestamp: '2 mins ago',
      read: false,
      actionRoute: 'anomalies',
      actionLabel: 'Resolve in Anomaly Engine',
      sourceModule: 'ANOMALY_ENGINE',
      metadata: { penaltySaved: 1800 }
    },
    {
      id: 'ALT-2026-002',
      title: 'Computer Vision: Crushed Packaging Detected',
      message: 'Camera #02 (Aisle B-04) identified carton deformation index 88.4% on SKU-APP-009. Automated reroute triggered for AGV-02.',
      type: 'CRITICAL',
      priority: 'CRITICAL',
      timestamp: '7 mins ago',
      read: false,
      actionRoute: 'computer-vision',
      actionLabel: 'Inspect CV Stream',
      sourceModule: 'COMPUTER_VISION'
    },
    {
      id: 'ALT-2026-003',
      title: 'AI Reorder Optimization: Cold Chain SKU-COLD-001',
      message: 'FEFO Engine calculated DOI at 1.8 days with 94.2% surge risk. Automated PO draft #PO-2026-89 prepared with 40 units replenishment.',
      type: 'AI_RECOMMENDATION',
      priority: 'HIGH',
      timestamp: '15 mins ago',
      read: false,
      actionRoute: 'forecasting',
      actionLabel: 'Review Demand Forecast',
      sourceModule: 'INVENTORY'
    },
    {
      id: 'ALT-2026-004',
      title: 'AGV-03 Bravo Low Battery Intercept',
      message: 'Battery level reached 18%. Autonomous reroute to Dock Charging Station Pad #2 initiated.',
      type: 'WARNING',
      priority: 'MEDIUM',
      timestamp: '28 mins ago',
      read: true,
      actionRoute: 'digital-twin',
      actionLabel: 'View Floor Plan',
      sourceModule: 'DIGITAL_TWIN'
    }
  ],

  equipment: [
    { id: 'EQ-AGV-01', name: 'AGV Alpha (Kuka KMP 600P)', type: 'AGV', status: 'ACTIVE_PICKING', battery: 94, speedMps: 1.6, healthPercent: 99, currentZone: 'ZONE_A', x: 180, y: 220, targetX: 340, targetY: 220, payloadWeightKg: 42.5, maxPayloadKg: 600, totalDistanceTodayKm: 14.8 },
    { id: 'EQ-AGV-02', name: 'AGV Bravo (Fetch Robotics)', type: 'AGV', status: 'ACTIVE_PICKING', battery: 82, speedMps: 1.4, healthPercent: 97, currentZone: 'ZONE_B', x: 420, y: 310, targetX: 520, targetY: 180, payloadWeightKg: 78.0, maxPayloadKg: 500, totalDistanceTodayKm: 18.2 },
    { id: 'EQ-AGV-03', name: 'AGV Gamma (MiR 250)', type: 'AGV', status: 'CHARGING', battery: 28, speedMps: 0.0, healthPercent: 93, currentZone: 'CHARGING_BAY', x: 90, y: 480, targetX: 90, targetY: 480, payloadWeightKg: 0, maxPayloadKg: 250, totalDistanceTodayKm: 22.1 },
    { id: 'EQ-AGV-04', name: 'AGV Delta (Omron LD-90)', type: 'AGV', status: 'IDLE', battery: 89, speedMps: 0.0, healthPercent: 100, currentZone: 'STAGING', x: 640, y: 380, targetX: 640, targetY: 380, payloadWeightKg: 0, maxPayloadKg: 100, totalDistanceTodayKm: 9.4 },
    { id: 'EQ-FL-01', name: 'Heavy Forklift Jungheinrich', type: 'FORKLIFT', status: 'TRANSIT', battery: 76, speedMps: 2.8, healthPercent: 96, currentZone: 'ZONE_C', x: 580, y: 120, targetX: 720, targetY: 120, payloadWeightKg: 420.0, maxPayloadKg: 2500, totalDistanceTodayKm: 28.6 }
  ],

  racks: [
    { binId: 'BIN_A1', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 1, capacityMax: 100, currentUnits: 84, fillPercentage: 84, primarySku: 'SKU-TECH-002', primarySkuName: 'Jetson Orin Compute Modules', x: 80, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_A2', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 2, capacityMax: 50, currentUnits: 7, fillPercentage: 14, primarySku: 'SKU-TECH-003', primarySkuName: '4K Ultra-HD Vision Sensors', x: 190, y: 100, width: 90, height: 60, status: 'NEAR_EMPTY' },
    { binId: 'BIN_A3', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 3, capacityMax: 80, currentUnits: 65, fillPercentage: 81, primarySku: 'SKU-TECH-004', primarySkuName: 'RF Transceivers', x: 80, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_A4', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 4, capacityMax: 60, currentUnits: 48, fillPercentage: 80, primarySku: 'SKU-TECH-001', primarySkuName: 'LiDAR Sensors', x: 190, y: 180, width: 90, height: 60, status: 'OPTIMAL' },

    { binId: 'BIN_B1', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 1, capacityMax: 400, currentUnits: 320, fillPercentage: 80, primarySku: 'SKU-APP-001', primarySkuName: 'High-Vis Safety Vests', x: 340, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B2', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 2, capacityMax: 500, currentUnits: 380, fillPercentage: 76, primarySku: 'SKU-APP-002', primarySkuName: 'Kevlar Safety Gloves', x: 450, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B3', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 3, capacityMax: 300, currentUnits: 260, fillPercentage: 86, primarySku: 'SKU-APP-004', primarySkuName: 'Barcoding Labels Roll', x: 340, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B4', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 4, capacityMax: 250, currentUnits: 210, fillPercentage: 84, primarySku: 'SKU-APP-009', primarySkuName: 'Insulation Foam Roll', x: 450, y: 180, width: 90, height: 60, status: 'DEFECT_FLAGGED' },

    { binId: 'BIN_C1', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 1, capacityMax: 200, currentUnits: 140, fillPercentage: 70, primarySku: 'SKU-IND-004', primarySkuName: 'Stepper Motors 24V', x: 80, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C2', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 2, capacityMax: 150, currentUnits: 110, fillPercentage: 73, primarySku: 'SKU-IND-005', primarySkuName: 'Servo Drives 48V', x: 190, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C3', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 3, capacityMax: 100, currentUnits: 45, fillPercentage: 45, primarySku: 'SKU-IND-006', primarySkuName: 'Hydraulic Couplers', x: 80, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C4', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 4, capacityMax: 80, currentUnits: 62, fillPercentage: 77, primarySku: 'SKU-IND-007', primarySkuName: 'Pneumatic Actuators', x: 190, y: 370, width: 90, height: 60, status: 'OPTIMAL' },

    { binId: 'BIN_D1', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Deep Freeze (-80°C Cryo)', temperature: '-80°C', shelf: 1, capacityMax: 50, currentUnits: 36, fillPercentage: 72, primarySku: 'SKU-COLD-001', primarySkuName: 'Cryogenic Vials', x: 340, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D2', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 2, capacityMax: 120, currentUnits: 98, fillPercentage: 81, primarySku: 'SKU-COLD-003', primarySkuName: 'Vaccine Stabilizers', x: 450, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D3', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 3, capacityMax: 150, currentUnits: 115, fillPercentage: 76, primarySku: 'SKU-COLD-002', primarySkuName: 'Enzyme Buffer Kit', x: 340, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D4', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Temperature Monitored (15°C)', temperature: '15°C', shelf: 4, capacityMax: 200, currentUnits: 170, fillPercentage: 85, primarySku: 'SKU-COLD-004', primarySkuName: 'Specialty Reagents', x: 450, y: 370, width: 90, height: 60, status: 'OPTIMAL' }
  ],

  products: [
    { sku: 'SKU-TECH-001', name: 'Industrial LiDAR Transceiver', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A4', stockQty: 48, allocatedQty: 14, availableQty: 34, reorderPoint: 20, safetyStock: 10, dailyVelocity: 6.2, daysOfInventory: 7.7, abcClass: 'A', unitPrice: 1425.00, supplier: 'Ouster Opto', leadTimeDays: 3 },
    { sku: 'SKU-TECH-002', name: 'Embedded AI Compute Module (Jetson)', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A1', stockQty: 84, allocatedQty: 18, availableQty: 66, reorderPoint: 30, safetyStock: 15, dailyVelocity: 11.5, daysOfInventory: 7.3, abcClass: 'A', unitPrice: 800.00, supplier: 'NVIDIA Enterprise', leadTimeDays: 4 },
    { sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A2', stockQty: 7, allocatedQty: 7, availableQty: 0, reorderPoint: 25, safetyStock: 12, dailyVelocity: 8.4, daysOfInventory: 0.8, abcClass: 'A', unitPrice: 850.00, supplier: 'Sony Image Systems', leadTimeDays: 2 },
    { sku: 'SKU-COLD-001', name: 'Cryogenic Sample Containers (-80°C)', category: 'Cold Chain Life Science', zone: 'ZONE_D', bin: 'BIN_D1', stockQty: 36, allocatedQty: 20, availableQty: 16, reorderPoint: 25, safetyStock: 15, dailyVelocity: 9.0, daysOfInventory: 4.0, abcClass: 'A', unitPrice: 990.00, supplier: 'Thermo Scientific Bio', leadTimeDays: 2 },
    { sku: 'SKU-COLD-002', name: 'Enzyme Buffer Kit (Refrigerated 4°C)', category: 'Cold Chain Life Science', zone: 'ZONE_D', bin: 'BIN_D3', stockQty: 115, allocatedQty: 15, availableQty: 100, reorderPoint: 40, safetyStock: 20, dailyVelocity: 14.0, daysOfInventory: 8.2, abcClass: 'B', unitPrice: 220.00, supplier: 'Sigma Aldrich', leadTimeDays: 3 },
    { sku: 'SKU-IND-004', name: 'Precision Stepper Motor 24V', category: 'Industrial & Robotics', zone: 'ZONE_C', bin: 'BIN_C1', stockQty: 140, allocatedQty: 32, availableQty: 108, reorderPoint: 50, safetyStock: 25, dailyVelocity: 16.5, daysOfInventory: 8.4, abcClass: 'B', unitPrice: 320.00, supplier: 'Oriental Motor Corp', leadTimeDays: 5 },
    { sku: 'SKU-IND-007', name: 'Pneumatic Gripper Actuator', category: 'Industrial & Robotics', zone: 'ZONE_C', bin: 'BIN_C4', stockQty: 62, allocatedQty: 8, availableQty: 54, reorderPoint: 20, safetyStock: 10, dailyVelocity: 4.8, daysOfInventory: 12.9, abcClass: 'C', unitPrice: 480.00, supplier: 'SMC Corporation', leadTimeDays: 4 },
    { sku: 'SKU-APP-002', name: 'Industrial Kevlar Safety Gloves', category: 'Apparel & Safety', zone: 'ZONE_B', bin: 'BIN_B2', stockQty: 380, allocatedQty: 100, availableQty: 280, reorderPoint: 150, safetyStock: 80, dailyVelocity: 35.0, daysOfInventory: 10.8, abcClass: 'B', unitPrice: 31.00, supplier: 'Ansell Protective', leadTimeDays: 3 },
    { sku: 'SKU-APP-009', name: 'Thermal Insulation Packing Foam', category: 'Apparel & Safety', zone: 'ZONE_B', bin: 'BIN_B4', stockQty: 210, allocatedQty: 50, availableQty: 156, reorderPoint: 80, safetyStock: 40, dailyVelocity: 22.0, daysOfInventory: 9.5, abcClass: 'C', unitPrice: 24.00, supplier: 'Sealed Air Materials', leadTimeDays: 2 }
  ],

  orders: [
    { id: 'ORD-9901', customer: 'Tesla Gigafactory 1', customerTier: 'VIP', destination: 'Austin, TX', carrier: 'FedEx Priority', status: 'PICKING', priorityScore: 99.4, slaMinutesRemaining: 45, totalValue: 14250.00, boxSizeRecommendation: 'Medium Corrugated', items: [{ sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', quantity: 10, allocatedBin: 'BIN_A2' }] },
    { id: 'ORD-9892', customer: 'Apex Robotics Labs', customerTier: 'ENTERPRISE', destination: 'San Jose, CA', carrier: 'DHL Express', status: 'PACKING', priorityScore: 88.0, slaMinutesRemaining: 135, totalValue: 8640.00, boxSizeRecommendation: 'Large Heavy-Duty', items: [{ sku: 'SKU-IND-004', name: 'Precision Stepper Motor 24V', quantity: 12, allocatedBin: 'BIN_C1' }] },
    { id: 'ORD-9884', customer: 'Nova Logistics', customerTier: 'STANDARD', destination: 'Chicago, IL', carrier: 'UPS Ground', status: 'ALLOCATED', priorityScore: 42.5, slaMinutesRemaining: 1320, totalValue: 2450.00, boxSizeRecommendation: 'Large Heavy-Duty', items: [{ sku: 'SKU-APP-009', name: 'Thermal Insulation Foam', quantity: 50, allocatedBin: 'BIN_B4' }] },
    { id: 'ORD-9877', customer: 'BioLife Cold Solutions', customerTier: 'VIP', destination: 'Boston, MA', carrier: 'FedEx Priority', status: 'QC_PASSED', priorityScore: 96.2, slaMinutesRemaining: 90, totalValue: 19800.00, boxSizeRecommendation: 'Medium Corrugated', items: [{ sku: 'SKU-COLD-001', name: 'Cryogenic Sample Containers', quantity: 20, allocatedBin: 'BIN_D1' }] }
  ],

  anomalies: [
    {
      id: 'ANOM-2026-001',
      type: 'STOCK_SHORTAGE_CONFLICT',
      title: 'Urgent VIP Order Stock Preemption Conflict',
      description: 'VIP Order #ORD-9901 (Tesla) requires 10x 4K Cameras (SKU-TECH-003). Bin A-02 only has 7 units physically present. Standard Order #ORD-9884 is currently queued for 3 units.',
      severity: 'CRITICAL',
      detectedAt: '3 mins ago',
      status: 'ACTIVE',
      confidenceScore: 99.4,
      aiRootCause: 'Concurrent allocation race condition combined with delayed inbound PO-2026-101.',
      proposedResolution: {
        title: 'Autonomous Split-Shipment & PO Synchronization',
        description: 'Preempt 100% of 7 available units for VIP Order #ORD-9901 immediately via FedEx Priority Air. Auto-bind remaining 3 units to incoming PO-2026-101. Place Standard Ground Order on backorder schedule with zero customer SLA penalty.',
        financialBenefit: '$1,800 Contract Breach Penalty Avoided',
        timeToExecuteSec: 1.2,
        steps: [
          'Preempt 7x SKU-TECH-003 from Bin A2 for Wave #ORD-9901',
          'Generate Split Air Waybill FX-9901-4482',
          'Auto-bind remaining 3x units to PO-2026-101 cross-dock pipeline',
          'Notify Tesla Logistics Hub of on-time dispatch'
        ]
      }
    },
    {
      id: 'ANOM-2026-002',
      type: 'DAMAGED_ITEM_IN_WAVE',
      title: 'Damaged Item Detected on Active Pick Aisle B-04',
      description: 'Overhead Camera #02 detected carton crushed corner on SKU-APP-009 (Insulation Foam). Defect confidence 98.4%.',
      severity: 'HIGH',
      detectedAt: '8 mins ago',
      status: 'ACTIVE',
      confidenceScore: 98.4,
      aiRootCause: 'Mechanical clamp stress during previous forklift restock cycle.',
      proposedResolution: {
        title: 'Autonomous Quarantine Transfer & Path Reroute',
        description: 'Flag 4 units in Bin B4 to BIN_Q1 Quarantine Bay. Reroute AGV-02 Bravo to backup inventory in Bin B2. Log automated Supplier RMA ticket #RMA-2026-44.',
        financialBenefit: 'Zero Discrepancy Customer Return Avoidance ($420)',
        timeToExecuteSec: 0.8,
        steps: [
          'Lock Bin B4 inventory from active pick waves',
          'Dispatch AGV-02 Bravo to alternative Bin B2',
          'Generate Supplier Return RMA #RMA-2026-44 for Sealed Air Materials',
          'Transfer damaged units to BIN_Q1 Quarantine Bay'
        ]
      }
    }
  ],

  visionFeeds: [
    {
      cameraId: 'CAM-01-DOCK',
      cameraName: 'Inbound Dock 01 (Dimensioner & Ingestion)',
      zone: 'Receiving Dock A',
      fps: 30,
      resolution: '3840x2160 (4K HDR)',
      status: 'ONLINE_ACTIVE',
      detections: [
        { label: 'Barcode GS1-128', confidence: 0.998, bbox: [22, 35, 18, 12], type: 'BARCODE', detail: 'Payload SKU-TECH-002 • Batch #BT-902' },
        { label: 'Pallet Carton 42kg', confidence: 0.975, bbox: [18, 25, 45, 50], type: 'OK', detail: 'Volumetric Dimensions: 60x40x45cm verified' }
      ],
      aiAnalysisSummary: 'Inbound ingestion verified without discrepancy. Barcode decoded to Jetson Orin modules. Dimensional weight matches bill of lading.'
    },
    {
      cameraId: 'CAM-02-AISLE-B',
      cameraName: 'Aisle B-04 Overhead Inspection',
      zone: 'Zone B Apparel',
      fps: 60,
      resolution: '2560x1440 (2K 60FPS)',
      status: 'WARNING_TRIGGERED',
      detections: [
        { label: 'Carton Deformation / Crush', confidence: 0.984, bbox: [32, 38, 24, 28], type: 'DEFECT', detail: 'Severe corner compression (Impact force > 350N)' },
        { label: 'SKU-APP-009 Tag', confidence: 0.991, bbox: [38, 48, 12, 8], type: 'BARCODE', detail: 'Item #009 at Shelf Level 4' }
      ],
      aiAnalysisSummary: 'Package crush detected on Bin B-04. High likelihood of product compromise during manual handling.',
      autoActionRecommended: 'Autonomous Quarantine Trigger: Move 4 units to BIN_Q1 and generate RMA #RMA-2026-44'
    },
    {
      cameraId: 'CAM-03-CONVEYOR',
      cameraName: 'Conveyor Line 1 QC Scanner & Sorter',
      zone: 'Packing Station 01',
      fps: 120,
      resolution: '1920x1080 (High Speed)',
      status: 'ONLINE_ACTIVE',
      detections: [
        { label: 'Order #ORD-9901 Tote', confidence: 0.999, bbox: [30, 25, 40, 48], type: 'OK', detail: 'Weight 42.5kg verified against theoretical BOM' },
        { label: 'FedEx Air Waybill Barcode', confidence: 0.997, bbox: [44, 45, 15, 14], type: 'BARCODE', detail: 'Route: Austin TX Hub 4' }
      ],
      aiAnalysisSummary: 'Conveyor sorting belt moving at 2.2 m/s. All 14 items inside tote verified via weight/volume visual cross-check.'
    },
    {
      cameraId: 'CAM-04-SAFETY-DOCK',
      cameraName: 'Loading Bay 04 Safety & PPE Monitor',
      zone: 'Dispatch Bay 4',
      fps: 30,
      resolution: '1920x1080',
      status: 'ONLINE_ACTIVE',
      detections: [
        { label: 'Safety Hardhat Detected', confidence: 0.992, bbox: [42, 18, 12, 12], type: 'OK', detail: 'Operator #DM-04 verified' },
        { label: 'Hi-Vis Vest Detected', confidence: 0.985, bbox: [40, 28, 16, 24], type: 'OK', detail: 'Class 3 Reflective Wear compliant' }
      ],
      aiAnalysisSummary: 'Zero PPE infractions in Dispatch Bay 4. AGV safe clearance zone maintained at > 2.5 meters.'
    }
  ]
};

// Global Navigation Function
function navigateTab(route) {
  sound.click();
  state.activeTab = route;

  // Update Nav Buttons
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-route') === route) {
      btn.classList.add('active-nav-tab');
      btn.classList.add('text-cyan-300');
    } else {
      btn.classList.remove('active-nav-tab');
      btn.classList.remove('text-cyan-300');
    }
  });

  renderApp();
}

function toggleAudioSynthesizer() {
  sound.enabled = !sound.enabled;
  const btn = document.getElementById('audio-toggle-btn');
  if (sound.enabled) {
    sound.click();
    btn.className = 'p-2.5 rounded-xl border border-cyan-500/40 bg-slate-900 text-cyan-400 hover:bg-slate-800 transition';
    btn.innerHTML = '<i data-lucide="volume-2" class="w-4 h-4"></i>';
  } else {
    btn.className = 'p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-600 hover:text-slate-400 transition';
    btn.innerHTML = '<i data-lucide="volume-x" class="w-4 h-4"></i>';
  }
  lucide.createIcons();
}

function toggleSimulationLoop() {
  state.simulationRunning = !state.simulationRunning;
  sound.click();
  const btn = document.getElementById('sim-loop-btn');
  if (state.simulationRunning) {
    btn.className = 'p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-emerald-400 transition';
    btn.innerHTML = '<i data-lucide="pause" class="w-4 h-4"></i>';
  } else {
    btn.className = 'p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-400 transition';
    btn.innerHTML = '<i data-lucide="play" class="w-4 h-4"></i>';
  }
  lucide.createIcons();
}

// ----------------- PAGE RENDERERS ----------------- //

function renderLandingPage() {
  return `
    <div class="space-y-12 py-4">
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 sm:p-14 shadow-2xl">
        <div class="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-4xl space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-cyan-400 animate-spin" style="animation-duration: 6s;"></i>
            <span>Autonomous Smart Fulfillment & Digital Twin Engine</span>
          </div>

          <h1 class="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Next-Gen Autonomous <br />
            <span class="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
              Warehouse Intelligence
            </span>
          </h1>

          <p class="text-base sm:text-xl text-slate-300 font-light leading-relaxed max-w-2xl">
            Real-time 2D/3D Digital Twin, sub-second edge AI pick-path routing, automated anomaly self-healing, and computer vision quality inspection.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <button onclick="navigateTab('dashboard')" class="flex items-center gap-3 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95">
              <span>Launch Mission Control</span>
              <i data-lucide="arrow-right" class="w-5 h-5"></i>
            </button>
            <button onclick="navigateTab('digital-twin')" class="flex items-center gap-2 px-6 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold border border-slate-700 transition hover:border-slate-500">
              <i data-lucide="compass" class="w-5 h-5 text-cyan-400"></i>
              <span>Explore Live Digital Twin</span>
            </button>
          </div>

          <div class="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div class="flex items-center gap-2.5 text-slate-400">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span><strong class="text-white">${state.equipment.length} Units</strong> Active</span>
            </div>
            <div class="flex items-center gap-2.5 text-slate-400">
              <i data-lucide="check-circle" class="w-4 h-4 text-cyan-400"></i>
              <span><strong class="text-white">99.4%</strong> SLA Adherence</span>
            </div>
            <div class="flex items-center gap-2.5 text-slate-400">
              <i data-lucide="eye" class="w-4 h-4 text-purple-400"></i>
              <span><strong class="text-white">4 CV Streams</strong> Realtime</span>
            </div>
            <div class="flex items-center gap-2.5 text-slate-400">
              <i data-lucide="zap" class="w-4 h-4 text-amber-400"></i>
              <span><strong class="text-white">0.02s</strong> Route Latency</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onclick="navigateTab('digital-twin')" class="cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-xl space-y-4">
          <div class="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"><i data-lucide="compass" class="w-6 h-6"></i></div>
          <h3 class="text-lg font-bold text-white">2D/3D Live Digital Twin Floor</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Real-time AGV robotics movement, rack capacity heatmaps, and shortest-path waypoints.</p>
        </div>

        <div onclick="navigateTab('computer-vision')" class="cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all shadow-xl space-y-4">
          <div class="p-3 w-fit rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20"><i data-lucide="eye" class="w-6 h-6"></i></div>
          <h3 class="text-lg font-bold text-white">AI Computer Vision Scanner</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Live multi-camera inspection feeds, crushed carton detection, barcode decoding, and PPE monitor.</p>
        </div>

        <div onclick="navigateTab('anomalies')" class="cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-red-500/50 transition-all shadow-xl space-y-4">
          <div class="p-3 w-fit rounded-xl bg-red-500/10 text-red-400 border border-red-500/20"><i data-lucide="shield-alert" class="w-6 h-6"></i></div>
          <h3 class="text-lg font-bold text-white">Anomaly Engine & Auto-Heal</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Autonomous resolution for stockout conflicts, damaged items reroute, and FEFO rebalancing.</p>
        </div>
      </div>
    </div>
  `;
}

function renderDashboardPage() {
  const activeAnomalies = state.anomalies.filter(a => a.status === 'ACTIVE').length;
  const activeOrders = state.orders.filter(o => o.status !== 'DISPATCHED' && o.status !== 'DELIVERED').length;
  const criticalAlerts = state.notifications.filter(n => n.type === 'CRITICAL' && !n.read).length;

  return `
    <div class="space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">Autonomous Operations Engine Online</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Warehouse Executive Command Center</h1>
          <p class="text-xs sm:text-sm text-slate-400">Real-time digital twin telemetry, multi-order SLA scoring, and autonomous edge-case resolution.</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <button onclick="navigateTab('digital-twin')" class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition">
            <i data-lucide="compass" class="w-4 h-4"></i>
            <span>Open Digital Twin</span>
          </button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between"><span class="text-xs font-semibold text-slate-400 uppercase">Active Orders</span><div class="p-2 rounded-lg bg-cyan-500/10 text-cyan-400"><i data-lucide="boxes" class="w-4 h-4"></i></div></div>
          <div class="text-3xl font-extrabold text-white">${activeOrders}</div>
          <div class="text-xs text-emerald-400 font-medium">99.4% On-Time SLA Adherence</div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between"><span class="text-xs font-semibold text-slate-400 uppercase">AGV Fleet Status</span><div class="p-2 rounded-lg bg-purple-500/10 text-purple-400"><i data-lucide="bot" class="w-4 h-4"></i></div></div>
          <div class="text-3xl font-extrabold text-white">${state.equipment.filter(e => e.status === 'ACTIVE_PICKING').length} / ${state.equipment.length} Active</div>
          <div class="text-xs text-purple-300 font-medium">Avg Battery: 78.4% • 1.6 m/s Velocity</div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between"><span class="text-xs font-semibold text-slate-400 uppercase">Active Anomalies</span><div class="p-2 rounded-lg bg-red-500/10 text-red-400"><i data-lucide="alert-triangle" class="w-4 h-4"></i></div></div>
          <div class="text-3xl font-extrabold ${activeAnomalies > 0 ? 'text-red-400' : 'text-emerald-400'}">${activeAnomalies}</div>
          <div class="text-xs text-slate-400">${criticalAlerts} Unread Critical Signals</div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between"><span class="text-xs font-semibold text-slate-400 uppercase">Stock Valuation</span><div class="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><i data-lucide="trending-up" class="w-4 h-4"></i></div></div>
          <div class="text-3xl font-extrabold text-white">$148.6k</div>
          <div class="text-xs text-emerald-400 font-medium">9 SKU Lines in 4 Thermal Zones</div>
        </div>
      </div>

      <!-- Disruption Sandbox -->
      <div class="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 border border-slate-800 space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-2 text-sm font-bold text-white">
            <i data-lucide="sparkles" class="w-4 h-4 text-cyan-400"></i>
            <span>Interactive Operational Disruption Sandbox</span>
          </div>
          <span class="text-xs text-slate-400 font-mono">1-Click Autonomous Decision Demonstration</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <button onclick="triggerScenarioAction('vip_shortage')" class="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-red-500/30 hover:border-red-500 text-left transition group">
            <div>
              <div class="text-xs font-bold text-red-300">1. VIP Stock Shortage</div>
              <div class="text-[11px] text-slate-400">Preempt stock & avoid $1,800 SLA penalty</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-red-400"></i>
          </button>
          <button onclick="triggerScenarioAction('cv_defect')" class="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-amber-500/30 hover:border-amber-500 text-left transition group">
            <div>
              <div class="text-xs font-bold text-amber-300">2. Damaged Item in Wave</div>
              <div class="text-[11px] text-slate-400">Quarantine to BIN_Q1 & reroute AGV</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-amber-400"></i>
          </button>
          <button onclick="triggerScenarioAction('cold_chain')" class="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-purple-500/30 hover:border-purple-500 text-left transition group">
            <div>
              <div class="text-xs font-bold text-purple-300">3. FEFO Perishable Rebalance</div>
              <div class="text-[11px] text-slate-400">Prevent $2,700 life-science write-off</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-purple-400"></i>
          </button>
        </div>
      </div>

      <!-- Orders Pipeline + AGV Fleet -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-bold text-white flex items-center gap-2">
              <i data-lucide="boxes" class="w-5 h-5 text-cyan-400"></i>
              <span>Real-Time Order Fulfillment Queue</span>
            </h2>
            <button onclick="navigateTab('anomalies')" class="text-xs font-semibold text-cyan-400 hover:text-cyan-300">View Anomaly Engine →</button>
          </div>

          <div class="bg-slate-900/80 rounded-2xl border border-slate-800 divide-y divide-slate-800 overflow-hidden shadow-xl">
            ${state.orders.map(o => `
              <div class="p-4 sm:p-5 hover:bg-slate-900/90 transition space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-3">
                    <span class="font-mono text-sm font-bold text-white">${o.id}</span>
                    <span class="text-xs text-slate-300 font-medium">${o.customer}</span>
                    <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${o.customerTier === 'VIP' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400'}">${o.customerTier}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-mono font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">Score: ${o.priorityScore}</span>
                    <span class="text-xs font-mono font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded">${o.status}</span>
                  </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-400">
                  <div>Dest: <strong class="text-slate-300">${o.destination}</strong></div>
                  <div>Carrier: <strong class="text-slate-300">${o.carrier}</strong></div>
                  <div>SLA: <strong class="text-amber-400">${o.slaMinutesRemaining}m left</strong></div>
                  <div>Carton: <strong class="text-cyan-400">${o.boxSizeRecommendation}</strong></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- AGV Telemetry Sidebar -->
        <div class="space-y-4">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <i data-lucide="bot" class="w-5 h-5 text-purple-400"></i>
            <span>AGV Fleet Telemetry</span>
          </h2>
          <div class="bg-slate-900/80 rounded-2xl border border-slate-800 p-4 space-y-3 shadow-xl">
            ${state.equipment.map(eq => `
              <div class="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80 space-y-2">
                <div class="flex items-center justify-between text-xs font-bold text-white">
                  <span>${eq.name}</span>
                  <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">${eq.status}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span>Battery: <strong class="text-white">${eq.battery}%</strong></span>
                  <span>Zone: <strong class="text-cyan-400">${eq.currentZone}</strong></span>
                  <span>Speed: <strong class="text-emerald-400">${eq.speedMps} m/s</strong></span>
                </div>
                <div class="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div class="h-full rounded-full ${eq.battery > 50 ? 'bg-emerald-500' : 'bg-amber-500'}" style="width: ${eq.battery}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderDigitalTwinPage() {
  const selectedBin = state.racks.find(r => r.binId === state.selectedBinId) || state.racks[0];
  const selectedEquipment = state.equipment.find(e => e.id === state.selectedEquipmentId) || state.equipment[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <i data-lucide="compass" class="w-7 h-7 animate-spin" style="animation-duration: 20s;"></i>
          </div>
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              2D/3D Live Digital Twin Floor Map
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">REAL-TIME TELEMETRY</span>
            </h1>
            <p className="text-sm text-slate-400">Interactive warehouse spatial simulation with Dijkstra-TSP routing, 4 thermal zones, and live AGV robotics.</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <div class="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button onclick="setMapMode('STANDARD')" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${state.viewMode === 'STANDARD' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}">Floor Plan</button>
            <button onclick="setMapMode('HEATMAP')" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${state.viewMode === 'HEATMAP' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}">Capacity Heatmap</button>
            <button onclick="setMapMode('VELOCITY')" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${state.viewMode === 'VELOCITY' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}">ABC Velocity</button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div class="xl:col-span-3 bg-slate-950 rounded-2xl border border-slate-800 p-4 shadow-2xl relative overflow-hidden">
          <div class="w-full overflow-x-auto">
            <svg viewBox="0 0 800 520" class="w-full h-auto min-w-[700px] select-none" style="background: radial-gradient(circle at center, #0f172a 0%, #020617 100%)">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" stroke-width="0.75" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              <!-- Zones -->
              <rect x="60" y="80" width="240" height="180" rx="12" fill="#06b6d4" fill-opacity="0.04" stroke="#06b6d4" stroke-width="1" stroke-dasharray="4 4" />
              <text x="70" y="96" fill="#06b6d4" font-size="10" font-family="monospace" font-weight="bold">ZONE A: ELECTRONICS & TECH (21°C)</text>

              <rect x="320" y="80" width="240" height="180" rx="12" fill="#10b981" fill-opacity="0.04" stroke="#10b981" stroke-width="1" stroke-dasharray="4 4" />
              <text x="330" y="96" fill="#10b981" font-size="10" font-family="monospace" font-weight="bold">ZONE B: APPAREL & PACKAGING (23°C)</text>

              <rect x="60" y="270" width="240" height="180" rx="12" fill="#f59e0b" fill-opacity="0.04" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4 4" />
              <text x="70" y="286" fill="#f59e0b" font-size="10" font-family="monospace" font-weight="bold">ZONE C: INDUSTRIAL & MOTORS (22°C)</text>

              <rect x="320" y="270" width="240" height="180" rx="12" fill="#818cf8" fill-opacity="0.04" stroke="#818cf8" stroke-width="1" stroke-dasharray="4 4" />
              <text x="330" y="286" fill="#818cf8" font-size="10" font-family="monospace" font-weight="bold">ZONE D: COLD CHAIN & CRYO (-80°C to 4°C)</text>

              <!-- Quarantine Bay -->
              <rect x="580" y="240" width="180" height="90" rx="10" fill="#ef4444" fill-opacity="0.08" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 5" />
              <text x="590" y="260" fill="#f87171" font-size="11" font-family="monospace" font-weight="bold">⚠️ BIN_Q1 QUARANTINE BAY</text>

              <!-- Dispatch Docks -->
              <rect x="580" y="350" width="180" height="150" rx="10" fill="#8b5cf6" fill-opacity="0.06" stroke="#8b5cf6" stroke-width="1" />
              <text x="590" y="370" fill="#c084fc" font-size="11" font-family="monospace" font-weight="bold">🚚 DISPATCH DOCKS (BAYS 1-4)</text>

              <!-- Racks -->
              ${state.racks.map(bin => {
                const isSelected = state.selectedBinId === bin.binId;
                let fill = '#1e293b';
                let stroke = isSelected ? '#00f0ff' : bin.status === 'DEFECT_FLAGGED' ? '#ef4444' : '#334155';
                if (state.viewMode === 'HEATMAP') fill = bin.fillPercentage > 80 ? '#7f1d1d' : '#064e3b';
                return `
                  <g onclick="selectBin('${bin.binId}')" class="cursor-pointer">
                    <rect x="${bin.x}" y="${bin.y}" width="${bin.width}" height="${bin.height}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isSelected ? 2.5 : 1}" />
                    <text x="${bin.x + 8}" y="${bin.y + 18}" fill="${isSelected ? '#00f0ff' : '#f8fafc'}" font-size="10" font-family="monospace" font-weight="bold">${bin.binId}</text>
                    <text x="${bin.x + 8}" y="${bin.y + 32}" fill="#94a3b8" font-size="8">${bin.primarySku}</text>
                    <rect x="${bin.x + 8}" y="${bin.y + 44}" width="${bin.width - 16}" height="4" rx="2" fill="#334155" />
                    <rect x="${bin.x + 8}" y="${bin.y + 44}" width="${(bin.width - 16) * bin.fillPercentage / 100}" height="4" rx="2" fill="${bin.fillPercentage > 80 ? '#10b981' : '#f59e0b'}" />
                  </g>
                `;
              }).join('')}

              <!-- Moving AGVs -->
              ${state.equipment.map(eq => `
                <g onclick="selectEquipment('${eq.id}')" class="cursor-pointer">
                  ${eq.targetX ? `<line x1="${eq.x}" y1="${eq.y}" x2="${eq.targetX}" y2="${eq.targetY}" stroke="#00f0ff" stroke-width="1.5" stroke-dasharray="4 4" stroke-opacity="0.6" />` : ''}
                  <circle cx="${eq.x}" cy="${eq.y}" r="16" fill="${state.selectedEquipmentId === eq.id ? '#00f0ff' : '#1e1b4b'}" stroke="#38bdf8" stroke-width="2" />
                  <circle cx="${eq.x}" cy="${eq.y}" r="6" fill="${eq.battery < 25 ? '#ef4444' : '#10b981'}" />
                  <text x="${eq.x}" y="${eq.y + 26}" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="monospace" font-weight="bold">${eq.id.replace('EQ-', '')}</text>
                </g>
              `).join('')}
            </svg>
          </div>
        </div>

        <!-- Sidebar Inspector -->
        <div class="space-y-6">
          <div class="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <h3 class="text-sm font-bold text-white">${selectedBin.binId} Inspector</h3>
            <p class="text-[11px] text-slate-400">${selectedBin.zoneLabel}</p>
            <div class="space-y-2 text-xs">
              <div class="flex justify-between py-1 border-b border-slate-800"><span class="text-slate-400">SKU:</span><span class="font-mono text-white">${selectedBin.primarySku}</span></div>
              <div class="flex justify-between py-1 border-b border-slate-800"><span class="text-slate-400">Stock:</span><span class="text-emerald-400 font-bold">${selectedBin.currentUnits} / ${selectedBin.capacityMax} units</span></div>
              <div class="flex justify-between py-1"><span class="text-slate-400">Temp:</span><span class="font-mono text-cyan-400 font-bold">${selectedBin.temperature}</span></div>
            </div>
            <button onclick="dispatchAgvAction('${selectedEquipment.id}', '${selectedBin.binId}')" class="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition">
              Dispatch ${selectedEquipment.id} Here
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAlertsPage() {
  const filtered = state.notifications.filter(n => {
    if (state.alertsFilter === 'UNREAD') return !n.read;
    if (state.alertsFilter === 'CRITICAL') return n.type === 'CRITICAL' || n.priority === 'CRITICAL';
    if (state.alertsFilter === 'AI_RECOMMENDATION') return n.type === 'AI_RECOMMENDATION';
    return true;
  });

  const unreadCount = state.notifications.filter(n => !n.read).length;
  const criticalCount = state.notifications.filter(n => n.type === 'CRITICAL' || n.priority === 'CRITICAL').length;
  const aiCount = state.notifications.filter(n => n.type === 'AI_RECOMMENDATION').length;

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <i data-lucide="bell-ring" class="w-7 h-7 animate-pulse"></i>
          </div>
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Decision & Alert Intelligence Center
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">LIVE SSE</span>
            </h1>
            <p class="text-sm text-slate-400">Autonomous real-time event feed with explainable AI resolutions & audible haptic feedback.</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="markAllAlertsRead()" class="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
            <i data-lucide="check-check" class="w-4 h-4 text-emerald-400"></i>
            <span>Mark All Read</span>
          </button>
          <button onclick="clearAlertsFeed()" class="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/40 transition">
            <i data-lucide="trash-2" class="w-4 h-4 text-red-400"></i>
            <span>Clear Feed</span>
          </button>
        </div>
      </div>

      <!-- Filter Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div onclick="setAlertsFilter('ALL')" class="cursor-pointer p-4 rounded-xl border transition ${state.alertsFilter === 'ALL' ? 'bg-cyan-950/40 border-cyan-500/50' : 'bg-slate-900/60 border-slate-800'}">
          <div class="flex items-center justify-between text-xs text-slate-400 font-semibold uppercase"><span>Total Feed</span><i data-lucide="radio" class="w-4 h-4 text-cyan-400"></i></div>
          <div class="text-2xl font-bold text-white mt-2">${state.notifications.length}</div>
        </div>
        <div onclick="setAlertsFilter('CRITICAL')" class="cursor-pointer p-4 rounded-xl border transition ${state.alertsFilter === 'CRITICAL' ? 'bg-red-950/40 border-red-500/50' : 'bg-slate-900/60 border-slate-800'}">
          <div class="flex items-center justify-between text-xs text-red-400 font-semibold uppercase"><span>Critical Alerts</span><i data-lucide="alert-triangle" class="w-4 h-4 text-red-400"></i></div>
          <div class="text-2xl font-bold text-red-400 mt-2">${criticalCount}</div>
        </div>
        <div onclick="setAlertsFilter('AI_RECOMMENDATION')" class="cursor-pointer p-4 rounded-xl border transition ${state.alertsFilter === 'AI_RECOMMENDATION' ? 'bg-purple-950/40 border-purple-500/50' : 'bg-slate-900/60 border-slate-800'}">
          <div class="flex items-center justify-between text-xs text-purple-300 font-semibold uppercase"><span>AI Recommendations</span><i data-lucide="sparkles" class="w-4 h-4 text-purple-400"></i></div>
          <div class="text-2xl font-bold text-purple-300 mt-2">${aiCount}</div>
        </div>
        <div onclick="setAlertsFilter('UNREAD')" class="cursor-pointer p-4 rounded-xl border transition ${state.alertsFilter === 'UNREAD' ? 'bg-amber-950/40 border-amber-500/50' : 'bg-slate-900/60 border-slate-800'}">
          <div class="flex items-center justify-between text-xs text-amber-400 font-semibold uppercase"><span>Unread</span><i data-lucide="clock" class="w-4 h-4 text-amber-400"></i></div>
          <div class="text-2xl font-bold text-amber-400 mt-2">${unreadCount}</div>
        </div>
      </div>

      <!-- Filter View & Notification Feed -->
      <div class="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div class="flex items-center gap-2 p-4 border-b border-slate-800 bg-slate-950/40">
          <i data-lucide="filter" class="w-4 h-4 text-slate-400"></i>
          <span class="text-xs font-bold text-slate-400 uppercase mr-2">Filter View:</span>
          ${['ALL', 'CRITICAL', 'AI_RECOMMENDATION', 'UNREAD'].map(tabKey => `
            <button onclick="setAlertsFilter('${tabKey}')" class="px-3 py-1 text-xs font-medium rounded-lg transition ${state.alertsFilter === tabKey ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">
              ${tabKey.replace('_', ' ')}
            </button>
          `).join('')}
        </div>

        <div class="divide-y divide-slate-800/80">
          ${filtered.length === 0 ? `
            <div class="p-12 text-center text-slate-500">
              <i data-lucide="check-circle-2" class="w-12 h-12 text-slate-600 mx-auto mb-3"></i>
              <p class="font-medium text-slate-400">No alerts match the selected filter</p>
            </div>
          ` : filtered.map(alert => `
            <div class="p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 ${!alert.read ? 'bg-slate-900/90 border-l-4 border-l-cyan-500' : 'bg-slate-900/40'}">
              <div class="flex items-start gap-4 flex-1">
                <div class="mt-0.5 p-2.5 rounded-xl ${alert.type === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border border-red-500/30' : 'bg-purple-500/10 text-purple-300 border border-purple-500/30'}">
                  <i data-lucide="${alert.type === 'CRITICAL' ? 'shield-alert' : 'sparkles'}" class="w-5 h-5"></i>
                </div>
                <div class="space-y-1 flex-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-sm font-bold text-white">${alert.title}</span>
                    <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${alert.type === 'CRITICAL' ? 'bg-red-500/20 text-red-300' : 'bg-purple-500/20 text-purple-300'}">${alert.type}</span>
                    <span class="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-800">${alert.sourceModule}</span>
                  </div>
                  <p class="text-xs text-slate-300 leading-relaxed max-w-3xl">${alert.message}</p>
                  <div class="flex items-center gap-4 text-[11px] text-slate-500 pt-1 font-mono">
                    <span>🕒 ${alert.timestamp}</span>
                    ${alert.metadata?.penaltySaved ? `<span class="text-emerald-400 font-semibold">💰 Saved $${alert.metadata.penaltySaved}</span>` : ''}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                ${!alert.read ? `<button onclick="markAlertRead('${alert.id}')" class="px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg">Dismiss</button>` : ''}
                ${alert.actionRoute ? `<button onclick="navigateTab('${alert.actionRoute}')" class="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-cyan-500 text-slate-950">${alert.actionLabel || 'Inspect'} →</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderInventoryPage() {
  const filtered = state.products.filter(p => {
    const matchSearch = p.sku.toLowerCase().includes(state.inventorySearch.toLowerCase()) || p.name.toLowerCase().includes(state.inventorySearch.toLowerCase());
    const matchZone = state.inventoryZone === 'ALL' || p.zone === state.inventoryZone;
    const matchAbc = state.inventoryAbc === 'ALL' || p.abcClass === state.inventoryAbc;
    return matchSearch && matchZone && matchAbc;
  });

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Multi-Zone Smart Inventory Matrix
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">FEFO / ABC ENGINE</span>
          </h1>
          <p class="text-sm text-slate-400">Live stock levels, DOI predictive countdown, and inbound PO dock ingestion.</p>
        </div>
        <button onclick="restockAction('SKU-TECH-003', 25)" class="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg transition">
          <i data-lucide="truck" class="w-4 h-4"></i>
          <span>Receive PO-2026-101 (+25 Tech)</span>
        </button>
      </div>

      <!-- Inventory Table -->
      <div class="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-950/60 border-b border-slate-800 text-slate-400 font-mono uppercase">
              <tr>
                <th class="p-4">SKU / Item Name</th>
                <th class="p-4">Zone & Bin</th>
                <th class="p-4">ABC / DOI</th>
                <th class="p-4">Stock Levels</th>
                <th class="p-4">Unit Price</th>
                <th class="p-4 text-right">Quick Restock</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800">
              ${filtered.map(prod => `
                <tr class="hover:bg-slate-900/90 transition">
                  <td class="p-4">
                    <div class="font-mono font-bold text-white">${prod.sku}</div>
                    <div class="text-slate-300 font-medium">${prod.name}</div>
                  </td>
                  <td class="p-4">
                    <div class="font-mono font-semibold text-cyan-400">${prod.bin}</div>
                    <div class="text-[10px] text-slate-400">${prod.zone}</div>
                  </td>
                  <td class="p-4">
                    <span class="px-2 py-0.5 rounded font-mono font-bold text-[10px] bg-purple-500/20 text-purple-300">Class ${prod.abcClass}</span>
                    <div class="text-[11px] text-slate-400 mt-1">DOI: <strong>${prod.daysOfInventory} days</strong></div>
                  </td>
                  <td class="p-4">
                    <span class="font-mono text-sm font-bold ${prod.stockQty <= prod.reorderPoint ? 'text-red-400' : 'text-emerald-400'}">${prod.stockQty} Units</span>
                  </td>
                  <td class="p-4 font-mono text-slate-200 font-semibold">$${prod.unitPrice.toFixed(2)}</td>
                  <td class="p-4 text-right">
                    <button onclick="restockAction('${prod.sku}', 10)" class="px-2.5 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition">+10 Restock</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderComputerVisionPage() {
  const activeFeed = state.visionFeeds.find(f => f.cameraId === state.activeCameraId) || state.visionFeeds[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-400"><i data-lucide="eye" class="w-7 h-7"></i></div>
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Edge Computer Vision & AI Defect Scanner
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">YOLOv10 / OCR STREAM</span>
            </h1>
            <p class="text-sm text-slate-400">High-speed barcode OCR decoding, carton crush detection, and safety monitoring.</p>
          </div>
        </div>
        <button onclick="captureVisionFrameAction()" class="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-purple-500 hover:bg-purple-400 text-white shadow-lg transition">
          <i data-lucide="scan" class="w-4 h-4"></i>
          <span>Capture & Analyze Frame</span>
        </button>
      </div>

      <!-- Camera Selector -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${state.visionFeeds.map(feed => `
          <button onclick="selectCamera('${feed.cameraId}')" class="p-3.5 rounded-xl text-left border transition ${feed.cameraId === state.activeCameraId ? 'bg-purple-950/40 border-purple-500/60' : 'bg-slate-900/60 border-slate-800'}">
            <div class="flex items-center justify-between text-xs font-mono font-bold text-white">
              <span>${feed.cameraId}</span>
              <span class="text-[9px] px-1.5 py-0.5 rounded ${feed.status === 'WARNING_TRIGGERED' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}">${feed.status === 'WARNING_TRIGGERED' ? 'DEFECT' : 'ONLINE'}</span>
            </div>
            <div class="text-xs text-slate-300 truncate mt-1">${feed.cameraName}</div>
          </button>
        `).join('')}
      </div>

      <!-- Video Feed & HUD -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 bg-slate-950 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div class="relative aspect-video w-full rounded-xl bg-slate-900 overflow-hidden border border-slate-800 flex items-center justify-center">
            ${activeFeed.detections.map(det => `
              <div class="absolute border-2" style="left: ${det.bbox[0]}%; top: ${det.bbox[1]}%; width: ${det.bbox[2]}%; height: ${det.bbox[3]}%; border-color: ${det.type === 'DEFECT' ? '#ef4444' : '#00f0ff'}; background: ${det.type === 'DEFECT' ? '#ef444415' : '#00f0ff15'}">
                <div class="absolute -top-6 left-0 text-[10px] font-mono font-bold px-2 py-0.5 rounded" style="background: ${det.type === 'DEFECT' ? '#ef4444' : '#00f0ff'}; color: #020617">
                  ${det.label} (${(det.confidence * 100).toFixed(1)}%)
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
          <h3 class="text-sm font-bold text-white">Neural Classification Insights</h3>
          <p class="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800">${activeFeed.aiAnalysisSummary}</p>
          ${activeFeed.autoActionRecommended ? `
            <div class="p-3.5 rounded-xl bg-red-950/30 border border-red-500/40 space-y-2">
              <div class="text-xs font-bold text-red-300">Autonomous Action Recommended</div>
              <p class="text-[11px] text-slate-300">${activeFeed.autoActionRecommended}</p>
              <button onclick="resolveAnomalyAction('ANOM-2026-002'); navigateTab('anomalies')" class="w-full py-2 rounded-lg bg-red-500 text-slate-950 font-bold text-xs">Execute Quarantine & RMA</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderAnomaliesPage() {
  const current = state.anomalies.find(a => a.id === state.selectedAnomalyId) || state.anomalies[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400"><i data-lucide="shield-alert" class="w-7 h-7 animate-pulse"></i></div>
          <div>
            <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Autonomous Exception & Self-Healing Engine
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 font-mono border border-red-500/30">CLOSED-LOOP XAI</span>
            </h1>
            <p class="text-sm text-slate-400">Autonomous conflict arbitration, split-shipments, and supplier RMA workflows.</p>
          </div>
        </div>
        <button onclick="triggerScenarioAction('vip_shortage')" class="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-slate-200 border border-slate-700">Re-Inject VIP Scenario</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="space-y-3">
          <h2 class="text-sm font-bold text-slate-400 uppercase font-mono">Discrepancies (${state.anomalies.length})</h2>
          ${state.anomalies.map(anom => `
            <div onclick="selectAnomaly('${anom.id}')" class="cursor-pointer p-4 rounded-2xl border transition space-y-2 ${state.selectedAnomalyId === anom.id ? 'bg-slate-900 border-cyan-500' : 'bg-slate-900/60 border-slate-800'}">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${anom.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'}">${anom.severity}</span>
                <span class="text-[10px] font-mono text-slate-500">${anom.detectedAt}</span>
              </div>
              <h3 class="text-xs font-bold text-white">${anom.title}</h3>
              <div class="text-[11px] text-emerald-400 font-mono">Benefit: ${anom.proposedResolution.financialBenefit.split(' ')[0]}</div>
            </div>
          `).join('')}
        </div>

        ${current ? `
          <div class="lg:col-span-2 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <span class="font-mono text-xs font-bold text-cyan-400">${current.id}</span>
                <h2 class="text-xl font-bold text-white mt-1">${current.title}</h2>
              </div>
              ${current.status === 'ACTIVE' ? `
                <button onclick="resolveAnomalyAction('${current.id}')" class="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition">
                  <i data-lucide="zap" class="w-4 h-4"></i>
                  <span>Execute Autonomous Auto-Heal</span>
                </button>
              ` : `
                <div class="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">AUTONOMOUSLY RESOLVED</div>
              `}
            </div>

            <p class="text-xs sm:text-sm text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800">${current.description}</p>

            <div class="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-2">
              <div class="text-xs font-bold text-purple-300 flex items-center gap-2"><i data-lucide="bot" class="w-4 h-4"></i><span>AI Root Cause Diagnostics</span></div>
              <p class="text-xs text-slate-300">${current.aiRootCause}</p>
            </div>

            <div class="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-bold text-white">${current.proposedResolution.title}</h4>
                <span class="text-xs font-mono font-bold text-emerald-400">${current.proposedResolution.financialBenefit}</span>
              </div>
              <p class="text-xs text-slate-300">${current.proposedResolution.description}</p>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderForecastingPage() {
  const activeProduct = state.products.find(p => p.sku === state.forecastingSku) || state.products[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Predictive Demand & Supply Chain Forecasting
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono border border-amber-500/30">PROPHET / LSTM</span>
          </h1>
          <p class="text-sm text-slate-400">Stockout probability index, lead-time variance modeling, and safety stock calibration.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl">
          <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 class="text-lg font-bold text-white">Demand Depletion Forecast for ${activeProduct.name}</h2>
            <select onchange="selectForecastingSku(this.value)" class="px-3 py-1.5 text-xs font-mono rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 font-bold">
              ${state.products.map(p => `<option value="${p.sku}" ${p.sku === activeProduct.sku ? 'selected' : ''}>${p.sku} — ${p.name}</option>`).join('')}
            </select>
          </div>

          <div class="w-full bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            <svg viewBox="0 0 600 240" class="w-full h-auto select-none">
              <line x1="40" y1="200" x2="560" y2="200" stroke="#334155" stroke-width="1.5" />
              <path d="M 40 80 Q 120 70 200 110 T 320 140" fill="none" stroke="#00f0ff" stroke-width="2.5" />
              <path d="M 320 140 Q 420 170 560 195" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 5" />
              <line x1="40" y1="170" x2="560" y2="170" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="2 2" />
              <circle cx="320" cy="140" r="4" fill="#00f0ff" />
              <text x="310" y="130" fill="#00f0ff" font-size="9" font-family="monospace">TODAY</text>
            </svg>
          </div>
        </div>

        <div class="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
          <h3 class="text-sm font-bold text-white">Dynamic Reorder Engine</h3>
          <div class="space-y-2 text-xs">
            <div class="flex justify-between py-1 border-b border-slate-800"><span class="text-slate-400">DOI:</span><span class="font-mono font-bold text-emerald-400">${activeProduct.daysOfInventory} Days</span></div>
            <div class="flex justify-between py-1 border-b border-slate-800"><span class="text-slate-400">Risk (72h):</span><span class="font-mono font-bold ${activeProduct.stockQty <= activeProduct.reorderPoint ? 'text-red-400' : 'text-emerald-400'}">${activeProduct.stockQty <= activeProduct.reorderPoint ? '94.2% High' : '4.1% Nominal'}</span></div>
          </div>
          <button onclick="restockAction('${activeProduct.sku}', 30)" class="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg transition">
            Draft & Transmit Supplier PO (+30)
          </button>
        </div>
      </div>
    </div>
  `;
}

// ----------------- ACTION HANDLERS ----------------- //

function setAlertsFilter(f) {
  sound.click();
  state.alertsFilter = f;
  renderApp();
}

function markAlertRead(id) {
  sound.click();
  state.notifications = state.notifications.map(n => n.id === id ? { ...n, read: true } : n);
  renderApp();
}

function markAllAlertsRead() {
  sound.success();
  state.notifications = state.notifications.map(n => ({ ...n, read: true }));
  renderApp();
}

function clearAlertsFeed() {
  sound.click();
  state.notifications = [];
  renderApp();
}

function selectBin(binId) {
  sound.click();
  state.selectedBinId = binId;
  renderApp();
}

function selectEquipment(eqId) {
  sound.click();
  state.selectedEquipmentId = eqId;
  renderApp();
}

function setMapMode(m) {
  sound.click();
  state.viewMode = m;
  renderApp();
}

function selectCamera(camId) {
  sound.click();
  state.activeCameraId = camId;
  renderApp();
}

function selectAnomaly(anomId) {
  sound.click();
  state.selectedAnomalyId = anomId;
  renderApp();
}

function selectForecastingSku(sku) {
  sound.click();
  state.forecastingSku = sku;
  renderApp();
}

function dispatchAgvAction(agvId, binId) {
  sound.scannerBeep();
  const bin = state.racks.find(r => r.binId === binId);
  if (!bin) return;
  state.equipment = state.equipment.map(e => e.id === agvId ? { ...e, targetX: bin.x + 30, targetY: bin.y + 20, status: 'ACTIVE_PICKING' } : e);
  state.notifications.unshift({
    id: `ALT-${Date.now()}`,
    title: `${agvId} Dispatched to ${binId}`,
    message: `Autonomous AGV routing optimal path to ${bin.primarySkuName}. Estimated travel: 18 seconds.`,
    type: 'INFO',
    priority: 'LOW',
    timestamp: 'Just now',
    read: false,
    sourceModule: 'DIGITAL_TWIN'
  });
  renderApp();
}

function resolveAnomalyAction(id) {
  sound.success();
  state.anomalies = state.anomalies.map(a => a.id === id ? { ...a, status: 'RESOLVED' } : a);
  state.notifications.unshift({
    id: `ALT-${Date.now()}`,
    title: `Autonomous Auto-Heal Completed`,
    message: `AI Engine executed closed-loop resolution with financial benefit saved.`,
    type: 'AI_RECOMMENDATION',
    priority: 'HIGH',
    timestamp: 'Just now',
    read: false,
    sourceModule: 'ANOMALY_ENGINE'
  });
  renderApp();
}

function triggerScenarioAction(type) {
  sound.scannerBeep();
  if (type === 'vip_shortage') {
    state.anomalies = state.anomalies.map(a => a.id === 'ANOM-2026-001' ? { ...a, status: 'ACTIVE' } : a);
    state.notifications.unshift({
      id: `ALT-${Date.now()}`,
      title: 'Scenario Injected: Urgent Stock Conflict',
      message: 'VIP Order #ORD-9901 requires 10 units of 4K Vision Sensors. Available: 7.',
      type: 'CRITICAL',
      priority: 'CRITICAL',
      timestamp: 'Just now',
      read: false,
      actionRoute: 'anomalies',
      actionLabel: 'Resolve in Anomaly Engine',
      sourceModule: 'ANOMALY_ENGINE'
    });
    sound.alertCritical();
  } else if (type === 'cv_defect') {
    state.activeCameraId = 'CAM-02-AISLE-B';
    state.anomalies = state.anomalies.map(a => a.id === 'ANOM-2026-002' ? { ...a, status: 'ACTIVE' } : a);
    state.notifications.unshift({
      id: `ALT-${Date.now()}`,
      title: 'Scenario Injected: Crushed Box at Aisle B-04',
      message: 'Camera #02 flagged 98.4% carton damage. Autonomous quarantine required.',
      type: 'CRITICAL',
      priority: 'CRITICAL',
      timestamp: 'Just now',
      read: false,
      actionRoute: 'computer-vision',
      actionLabel: 'Inspect CV Stream',
      sourceModule: 'COMPUTER_VISION'
    });
    sound.alertCritical();
  } else if (type === 'cold_chain') {
    state.notifications.unshift({
      id: `ALT-${Date.now()}`,
      title: 'Scenario Injected: Cold Chain FEFO Rebalance',
      message: 'FEFO dynamic rebalance triggered to protect $2,700 life-science assets.',
      type: 'AI_RECOMMENDATION',
      priority: 'HIGH',
      timestamp: 'Just now',
      read: false,
      actionRoute: 'inventory',
      actionLabel: 'Inspect Inventory',
      sourceModule: 'INVENTORY'
    });
    sound.aiRecommend();
  }
  renderApp();
}

function captureVisionFrameAction() {
  sound.scannerBeep();
  setTimeout(() => {
    sound.aiRecommend();
    state.notifications.unshift({
      id: `ALT-${Date.now()}`,
      title: 'AI Neural Frame Analysis Verified',
      message: 'YOLOv10 processed 4K frame at 0.02s latency. All bounding boxes confirmed.',
      type: 'INFO',
      priority: 'LOW',
      timestamp: 'Just now',
      read: false,
      sourceModule: 'COMPUTER_VISION'
    });
    renderApp();
  }, 400);
}

function restockAction(sku, delta) {
  sound.success();
  state.products = state.products.map(p => p.sku === sku ? { ...p, stockQty: p.stockQty + delta, availableQty: p.availableQty + delta, daysOfInventory: +((p.stockQty + delta) / p.dailyVelocity).toFixed(1) } : p);
  state.notifications.unshift({
    id: `ALT-${Date.now()}`,
    title: `Inbound PO Restock Receipt (+${delta} units)`,
    message: `Received ${delta} units of ${sku} at Dock. Backorders fulfilled automatically!`,
    type: 'INFO',
    priority: 'MEDIUM',
    timestamp: 'Just now',
    read: false,
    sourceModule: 'INVENTORY'
  });
  renderApp();
}

// ----------------- MAIN RENDER & TICK LOOP ----------------- //

function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  // Update Nav badges
  const unreadAlerts = state.notifications.filter(n => !n.read).length;
  const activeAnomalies = state.anomalies.filter(a => a.status === 'ACTIVE').length;

  const alertBadge = document.getElementById('nav-alert-badge');
  if (alertBadge) alertBadge.textContent = unreadAlerts;

  const anomalyBadge = document.getElementById('nav-anomaly-badge');
  if (anomalyBadge) anomalyBadge.textContent = activeAnomalies;

  switch (state.activeTab) {
    case 'landing':
      root.innerHTML = renderLandingPage();
      break;
    case 'dashboard':
      root.innerHTML = renderDashboardPage();
      break;
    case 'digital-twin':
      root.innerHTML = renderDigitalTwinPage();
      break;
    case 'inventory':
      root.innerHTML = renderInventoryPage();
      break;
    case 'computer-vision':
      root.innerHTML = renderComputerVisionPage();
      break;
    case 'anomalies':
      root.innerHTML = renderAnomaliesPage();
      break;
    case 'forecasting':
      root.innerHTML = renderForecastingPage();
      break;
    case 'alerts':
      root.innerHTML = renderAlertsPage();
      break;
    default:
      root.innerHTML = renderDashboardPage();
  }

  lucide.createIcons();
}

// Live Spatial AGV Simulation Loop
setInterval(() => {
  if (!state.simulationRunning) return;

  let moved = false;
  state.equipment = state.equipment.map(eq => {
    if (eq.status === 'ACTIVE_PICKING' || eq.status === 'TRANSIT') {
      const targetX = eq.targetX || eq.x;
      const targetY = eq.targetY || eq.y;
      const dx = targetX - eq.x;
      const dy = targetY - eq.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 3) {
        moved = true;
        const step = eq.speedMps * 4 * state.simSpeed;
        return {
          ...eq,
          x: Math.round(eq.x + (dx / dist) * Math.min(dist, step)),
          y: Math.round(eq.y + (dy / dist) * Math.min(dist, step)),
          battery: Math.max(5, +(eq.battery - 0.005).toFixed(1))
        };
      } else {
        const randomRack = state.racks[Math.floor(Math.random() * state.racks.length)];
        return {
          ...eq,
          targetX: randomRack.x + 30,
          targetY: randomRack.y + 20
        };
      }
    }
    return eq;
  });

  if (moved && state.activeTab === 'digital-twin') {
    renderApp();
  }
}, 600);

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});
