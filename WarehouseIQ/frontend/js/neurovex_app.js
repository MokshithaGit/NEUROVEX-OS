/**
 * NEUROVEX™ OS — Autonomous Neural Intralogistics & Spatial Digital Twin Engine
 * Comprehensive Frontend Runtime v3.8 Quantum
 */

// ============================================================================
// 1. PROCEDURAL WEB AUDIO SYNTHESIZER
// ============================================================================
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

// ============================================================================
// 2. CENTRAL REACTIVE OPERATIONAL STATE
// ============================================================================
const state = {
  activeTab: 'dashboard',
  simulationRunning: true,
  simSpeed: 1,
  selectedBinId: 'BIN_A2',
  selectedEquipmentId: 'EQ-AGV-01',
  viewMode: 'STANDARD', // 'STANDARD', 'HEATMAP', 'VELOCITY', 'THERMAL'
  activeCameraId: 'CAM-01-DOCK',
  alertsFilter: 'ALL',
  selectedAnomalyId: 'ANOM-2026-001',
  selectedOrderId: 'ORD-9901',
  forecastingSku: 'SKU-TECH-003',
  forecastingTimeframe: '30D',
  inventoryZone: 'ALL',
  inventoryAbc: 'ALL',
  inventorySearch: '',
  ordersFilterStatus: 'ALL',
  activePickStep: 0,
  simulatedScaleReading: 42.52,
  weighScaleHold: false,
  dijkstraRouteActive: true,
  financialSavingsTotal: 4920,

  // Live Notifications Feed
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

  // AGV Robotics Fleet
  equipment: [
    { id: 'EQ-AGV-01', name: 'AGV Alpha (Kuka KMP 600P)', type: 'AGV', status: 'ACTIVE_PICKING', battery: 94, speedMps: 1.6, healthPercent: 99, currentZone: 'ZONE_A', x: 180, y: 220, targetX: 340, targetY: 220, payloadWeightKg: 42.5, maxPayloadKg: 600, totalDistanceTodayKm: 14.8 },
    { id: 'EQ-AGV-02', name: 'AGV Bravo (Fetch Robotics)', type: 'AGV', status: 'ACTIVE_PICKING', battery: 82, speedMps: 1.4, healthPercent: 97, currentZone: 'ZONE_B', x: 420, y: 310, targetX: 520, targetY: 180, payloadWeightKg: 78.0, maxPayloadKg: 500, totalDistanceTodayKm: 18.2 },
    { id: 'EQ-AGV-03', name: 'AGV Gamma (MiR 250)', type: 'AGV', status: 'CHARGING', battery: 28, speedMps: 0.0, healthPercent: 93, currentZone: 'CHARGING_BAY', x: 90, y: 480, targetX: 90, targetY: 480, payloadWeightKg: 0, maxPayloadKg: 250, totalDistanceTodayKm: 22.1 },
    { id: 'EQ-AGV-04', name: 'AGV Delta (Omron LD-90)', type: 'AGV', status: 'IDLE', battery: 89, speedMps: 0.0, healthPercent: 100, currentZone: 'STAGING', x: 640, y: 380, targetX: 640, targetY: 380, payloadWeightKg: 0, maxPayloadKg: 100, totalDistanceTodayKm: 9.4 },
    { id: 'EQ-FL-01', name: 'Heavy Forklift Jungheinrich', type: 'FORKLIFT', status: 'TRANSIT', battery: 76, speedMps: 2.8, healthPercent: 96, currentZone: 'ZONE_C', x: 580, y: 120, targetX: 720, targetY: 120, payloadWeightKg: 420.0, maxPayloadKg: 2500, totalDistanceTodayKm: 28.6 }
  ],

  // Warehouse Racks & Detailed Bins in 4 Thermal Climate Zones
  racks: [
    { binId: 'BIN_A1', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Cleanroom (21°C, 30% RH)', temperature: '21°C', shelf: 1, capacityMax: 100, currentUnits: 84, fillPercentage: 84, primarySku: 'SKU-TECH-002', primarySkuName: 'Jetson Orin Compute Modules', x: 80, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_A2', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Cleanroom (21°C, 30% RH)', temperature: '21°C', shelf: 2, capacityMax: 50, currentUnits: 7, fillPercentage: 14, primarySku: 'SKU-TECH-003', primarySkuName: '4K Ultra-HD Vision Sensors', x: 190, y: 100, width: 90, height: 60, status: 'NEAR_EMPTY' },
    { binId: 'BIN_A3', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Cleanroom (21°C, 30% RH)', temperature: '21°C', shelf: 3, capacityMax: 80, currentUnits: 65, fillPercentage: 81, primarySku: 'SKU-TECH-004', primarySkuName: 'RF Transceivers', x: 80, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_A4', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Cleanroom (21°C, 30% RH)', temperature: '21°C', shelf: 4, capacityMax: 60, currentUnits: 48, fillPercentage: 80, primarySku: 'SKU-TECH-001', primarySkuName: 'LiDAR Sensors', x: 190, y: 180, width: 90, height: 60, status: 'OPTIMAL' },

    { binId: 'BIN_B1', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging (23°C)', temperature: '23°C', shelf: 1, capacityMax: 400, currentUnits: 320, fillPercentage: 80, primarySku: 'SKU-APP-001', primarySkuName: 'High-Vis Safety Vests', x: 340, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B2', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging (23°C)', temperature: '23°C', shelf: 2, capacityMax: 500, currentUnits: 380, fillPercentage: 76, primarySku: 'SKU-APP-002', primarySkuName: 'Kevlar Safety Gloves', x: 450, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B3', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging (23°C)', temperature: '23°C', shelf: 3, capacityMax: 300, currentUnits: 260, fillPercentage: 86, primarySku: 'SKU-APP-004', primarySkuName: 'Barcoding Labels Roll', x: 340, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_B4', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging (23°C)', temperature: '23°C', shelf: 4, capacityMax: 250, currentUnits: 210, fillPercentage: 84, primarySku: 'SKU-APP-009', primarySkuName: 'Insulation Foam Roll', x: 450, y: 180, width: 90, height: 60, status: 'DEFECT_FLAGGED' },

    { binId: 'BIN_C1', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors (22°C)', temperature: '22°C', shelf: 1, capacityMax: 200, currentUnits: 140, fillPercentage: 70, primarySku: 'SKU-IND-004', primarySkuName: 'Stepper Motors 24V', x: 80, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C2', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors (22°C)', temperature: '22°C', shelf: 2, capacityMax: 150, currentUnits: 110, fillPercentage: 73, primarySku: 'SKU-IND-005', primarySkuName: 'Servo Drives 48V', x: 190, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C3', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors (22°C)', temperature: '22°C', shelf: 3, capacityMax: 100, currentUnits: 45, fillPercentage: 45, primarySku: 'SKU-IND-006', primarySkuName: 'Hydraulic Couplers', x: 80, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_C4', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors (22°C)', temperature: '22°C', shelf: 4, capacityMax: 80, currentUnits: 62, fillPercentage: 77, primarySku: 'SKU-IND-007', primarySkuName: 'Pneumatic Actuators', x: 190, y: 370, width: 90, height: 60, status: 'OPTIMAL' },

    { binId: 'BIN_D1', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Deep Freeze (-80°C Cryo)', temperature: '-80°C', shelf: 1, capacityMax: 50, currentUnits: 36, fillPercentage: 72, primarySku: 'SKU-COLD-001', primarySkuName: 'Cryogenic Vials', x: 340, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D2', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 2, capacityMax: 120, currentUnits: 98, fillPercentage: 81, primarySku: 'SKU-COLD-003', primarySkuName: 'Vaccine Stabilizers', x: 450, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D3', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 3, capacityMax: 150, currentUnits: 115, fillPercentage: 76, primarySku: 'SKU-COLD-002', primarySkuName: 'Enzyme Buffer Kit', x: 340, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
    { binId: 'BIN_D4', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Temperature Monitored (15°C)', temperature: '15°C', shelf: 4, capacityMax: 200, currentUnits: 170, fillPercentage: 85, primarySku: 'SKU-COLD-004', primarySkuName: 'Specialty Reagents', x: 450, y: 370, width: 90, height: 60, status: 'OPTIMAL' }
  ],

  // Products Catalog
  products: [
    { sku: 'SKU-TECH-001', name: 'Industrial LiDAR Transceiver', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A4', stockQty: 48, allocatedQty: 14, availableQty: 34, reorderPoint: 20, safetyStock: 10, dailyVelocity: 6.2, daysOfInventory: 7.7, abcClass: 'A', unitPrice: 1425.00, supplier: 'Ouster Opto', leadTimeDays: 3, weightKg: 1.4, volumeCm3: 850 },
    { sku: 'SKU-TECH-002', name: 'Embedded AI Compute Module (Jetson)', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A1', stockQty: 84, allocatedQty: 18, availableQty: 66, reorderPoint: 30, safetyStock: 15, dailyVelocity: 11.5, daysOfInventory: 7.3, abcClass: 'A', unitPrice: 800.00, supplier: 'NVIDIA Enterprise', leadTimeDays: 4, weightKg: 0.85, volumeCm3: 450 },
    { sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', category: 'Tech & Electronics', zone: 'ZONE_A', bin: 'BIN_A2', stockQty: 7, allocatedQty: 7, availableQty: 0, reorderPoint: 25, safetyStock: 12, dailyVelocity: 8.4, daysOfInventory: 0.8, abcClass: 'A', unitPrice: 850.00, supplier: 'Sony Image Systems', leadTimeDays: 2, weightKg: 0.92, volumeCm3: 600 },
    { sku: 'SKU-COLD-001', name: 'Cryogenic Sample Containers (-80°C)', category: 'Cold Chain Life Science', zone: 'ZONE_D', bin: 'BIN_D1', stockQty: 36, allocatedQty: 20, availableQty: 16, reorderPoint: 25, safetyStock: 15, dailyVelocity: 9.0, daysOfInventory: 4.0, abcClass: 'A', unitPrice: 990.00, supplier: 'Thermo Scientific Bio', leadTimeDays: 2, weightKg: 2.1, volumeCm3: 1200 },
    { sku: 'SKU-COLD-002', name: 'Enzyme Buffer Kit (Refrigerated 4°C)', category: 'Cold Chain Life Science', zone: 'ZONE_D', bin: 'BIN_D3', stockQty: 115, allocatedQty: 15, availableQty: 100, reorderPoint: 40, safetyStock: 20, dailyVelocity: 14.0, daysOfInventory: 8.2, abcClass: 'B', unitPrice: 220.00, supplier: 'Sigma Aldrich', leadTimeDays: 3, weightKg: 1.2, volumeCm3: 950 },
    { sku: 'SKU-IND-004', name: 'Precision Stepper Motor 24V', category: 'Industrial & Robotics', zone: 'ZONE_C', bin: 'BIN_C1', stockQty: 140, allocatedQty: 32, availableQty: 108, reorderPoint: 50, safetyStock: 25, dailyVelocity: 16.5, daysOfInventory: 8.4, abcClass: 'B', unitPrice: 320.00, supplier: 'Oriental Motor Corp', leadTimeDays: 5, weightKg: 3.5, volumeCm3: 1800 },
    { sku: 'SKU-IND-007', name: 'Pneumatic Gripper Actuator', category: 'Industrial & Robotics', zone: 'ZONE_C', bin: 'BIN_C4', stockQty: 62, allocatedQty: 8, availableQty: 54, reorderPoint: 20, safetyStock: 10, dailyVelocity: 4.8, daysOfInventory: 12.9, abcClass: 'C', unitPrice: 480.00, supplier: 'SMC Corporation', leadTimeDays: 4, weightKg: 1.8, volumeCm3: 1100 },
    { sku: 'SKU-APP-002', name: 'Industrial Kevlar Safety Gloves', category: 'Apparel & Safety', zone: 'ZONE_B', bin: 'BIN_B2', stockQty: 380, allocatedQty: 100, availableQty: 280, reorderPoint: 150, safetyStock: 80, dailyVelocity: 35.0, daysOfInventory: 10.8, abcClass: 'B', unitPrice: 31.00, supplier: 'Ansell Protective', leadTimeDays: 3, weightKg: 0.35, volumeCm3: 350 },
    { sku: 'SKU-APP-009', name: 'Thermal Insulation Packing Foam', category: 'Apparel & Safety', zone: 'ZONE_B', bin: 'BIN_B4', stockQty: 210, allocatedQty: 50, availableQty: 156, reorderPoint: 80, safetyStock: 40, dailyVelocity: 22.0, daysOfInventory: 9.5, abcClass: 'C', unitPrice: 24.00, supplier: 'Sealed Air Materials', leadTimeDays: 2, weightKg: 0.15, volumeCm3: 650 }
  ],

  // Live Order Queue
  orders: [
    {
      id: 'ORD-9901',
      orderNumber: 'WH-ORD-4401',
      customer: 'Tesla Gigafactory 1',
      customerTier: 'VIP',
      destination: 'Austin, TX (Hub 4)',
      carrier: 'FedEx Priority Air',
      status: 'PICKING',
      priorityScore: 99.4,
      slaMinutesRemaining: 45,
      totalValue: 14250.00,
      boxSizeRecommendation: 'Medium Corrugated (35x25x20 cm)',
      weightKg: 9.2,
      trackingNumber: 'TRK-FDX-990144-Z',
      dockAssigned: 'BAY-01 (Priority)',
      items: [
        { sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', quantity: 10, allocatedBin: 'BIN_A2', unitPrice: 850.00 }
      ]
    },
    {
      id: 'ORD-9892',
      orderNumber: 'WH-ORD-4389',
      customer: 'Apex Robotics Labs',
      customerTier: 'ENTERPRISE',
      destination: 'San Jose, CA',
      carrier: 'DHL Express Heavy',
      status: 'PACKING',
      priorityScore: 88.0,
      slaMinutesRemaining: 135,
      totalValue: 8640.00,
      boxSizeRecommendation: 'Large Heavy-Duty Box (50x40x30 cm)',
      weightKg: 42.0,
      trackingNumber: 'TRK-DHL-889211-X',
      dockAssigned: 'BAY-02',
      items: [
        { sku: 'SKU-IND-004', name: 'Precision Stepper Motor 24V', quantity: 12, allocatedBin: 'BIN_C1', unitPrice: 320.00 }
      ]
    },
    {
      id: 'ORD-9884',
      orderNumber: 'WH-ORD-4312',
      customer: 'Nova Logistics Corp',
      customerTier: 'STANDARD',
      destination: 'Chicago, IL',
      carrier: 'UPS Ground Linehaul',
      status: 'ALLOCATED',
      priorityScore: 42.5,
      slaMinutesRemaining: 1320,
      totalValue: 2450.00,
      boxSizeRecommendation: 'Large Heavy-Duty Box (50x40x30 cm)',
      weightKg: 18.5,
      trackingNumber: 'TRK-UPS-774412-G',
      dockAssigned: 'BAY-04',
      items: [
        { sku: 'SKU-APP-009', name: 'Thermal Insulation Foam', quantity: 50, allocatedBin: 'BIN_B4', unitPrice: 24.00 }
      ]
    },
    {
      id: 'ORD-9877',
      orderNumber: 'WH-ORD-4290',
      customer: 'BioLife Cold Solutions',
      customerTier: 'VIP',
      destination: 'Boston, MA (Cold Hub)',
      carrier: 'FedEx Priority Cryo',
      status: 'QC_PASSED',
      priorityScore: 96.2,
      slaMinutesRemaining: 90,
      totalValue: 19800.00,
      boxSizeRecommendation: 'Medium Insulated Bio-Box (35x25x20 cm)',
      weightKg: 42.0,
      trackingNumber: 'TRK-FDX-667790-C',
      dockAssigned: 'BAY-01 (Priority)',
      items: [
        { sku: 'SKU-COLD-001', name: 'Cryogenic Sample Containers', quantity: 20, allocatedBin: 'BIN_D1', unitPrice: 990.00 }
      ]
    }
  ],

  // Anomalies & Autonomous Resolutions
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

  // Computer Vision Stream Configurations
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
  ],

  // Dispatch Logistics Bays
  dispatchBays: [
    { bayId: 'BAY-01', carrier: 'FedEx Priority Air', destination: 'Austin / Boston / Dallas', status: 'LOADING_ACTIVE', parcelsLoaded: 18, maxCapacity: 40, departureTime: '14:45 (in 22m)', progress: 45 },
    { bayId: 'BAY-02', carrier: 'DHL Express Heavy', destination: 'San Jose / Frankfurt Hub', status: 'READY_TO_SEAL', parcelsLoaded: 32, maxCapacity: 35, departureTime: '15:10 (in 47m)', progress: 91 },
    { bayId: 'BAY-03', carrier: 'BlueDart Air Fast', destination: 'Mumbai / Bangalore Regional', status: 'WAITING_CARRIER', parcelsLoaded: 8, maxCapacity: 50, departureTime: '16:00 (in 97m)', progress: 16 },
    { bayId: 'BAY-04', carrier: 'UPS Ground Linehaul', destination: 'Chicago / Midwest Hub', status: 'LOADING_ACTIVE', parcelsLoaded: 24, maxCapacity: 60, departureTime: '17:30 (in 187m)', progress: 40 }
  ]
};

// ============================================================================
// 3. GLOBAL NAVIGATION & CONTROLLERS
// ============================================================================
function navigateTab(route) {
  sound.click();
  state.activeTab = route;

  // Update Nav Tab UI
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-route') === route) {
      btn.classList.add('active-nav-tab');
      btn.classList.add('text-cyan-400');
    } else {
      btn.classList.remove('active-nav-tab');
      btn.classList.remove('text-cyan-400');
    }
  });

  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setSimSpeed(multiplier) {
  sound.click();
  state.simSpeed = multiplier;
  [1, 2, 5].forEach(s => {
    const btn = document.getElementById(`sim-speed-${s}`);
    if (btn) {
      if (s === multiplier) {
        btn.className = 'px-2 py-1 rounded-lg font-mono font-bold text-cyan-400 bg-cyan-500/20';
      } else {
        btn.className = 'px-2 py-1 rounded-lg font-mono text-slate-400 hover:text-white';
      }
    }
  });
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

function triggerQuickChaos() {
  sound.alertCritical();
  const scenarios = ['vip_shortage', 'cv_defect', 'cold_chain'];
  const picked = scenarios[Math.floor(Math.random() * scenarios.length)];
  triggerScenarioAction(picked);
}

// Modal helper
function openModal(htmlContent) {
  sound.click();
  const container = document.getElementById('modal-container');
  const content = document.getElementById('modal-content');
  if (container && content) {
    content.innerHTML = htmlContent;
    container.classList.remove('hidden');
    lucide.createIcons();
  }
}

function closeModal() {
  sound.click();
  const container = document.getElementById('modal-container');
  if (container) {
    container.classList.add('hidden');
  }
}

// Close modal on background click
document.addEventListener('click', (e) => {
  const container = document.getElementById('modal-container');
  if (e.target === container) {
    closeModal();
  }
});

// Update UTC Live Clock
function updateClock() {
  const el = document.getElementById('live-clock');
  if (el) {
    const d = new Date();
    el.textContent = `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}:${String(d.getUTCSeconds()).padStart(2, '0')} UTC`;
  }
}
setInterval(updateClock, 1000);

// ============================================================================
// 4. VIEW RENDERERS (10 DEDICATED MODULES)
// ============================================================================

// --- VIEW 1: OVERVIEW / LANDING ---
function renderLandingPage() {
  return `
    <div class="space-y-10 py-2">
      <!-- Hero Banner -->
      <div class="relative overflow-hidden rounded-3xl glass-card-glow p-8 sm:p-14 shadow-2xl">
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-4xl space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-cyan-400 animate-spin" style="animation-duration: 6s;"></i>
            <span>Next-Gen Autonomous Intralogistics & Spatial AI</span>
          </div>

          <h1 class="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight font-display">
            NEUROVEX<span class="text-cyan-400">™ OS</span>
          </h1>
          <h2 class="text-xl sm:text-2xl font-bold text-slate-200">
            Autonomous Spatial Intralogistics & Digital Twin Platform
          </h2>

          <p class="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
            Empowered by Dijkstra-TSP dynamic pathfinding heuristics, edge YOLOv10 computer vision, and a closed-loop explainable AI decision engine that resolves warehouse conflicts in milliseconds.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <button onclick="navigateTab('dashboard')" class="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-extrabold text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95">
              <span>Launch Mission Control HUD</span>
              <i data-lucide="arrow-right" class="w-5 h-5"></i>
            </button>
            <button onclick="navigateTab('digital-twin')" class="flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold border border-slate-700 hover:border-cyan-500/50 transition">
              <i data-lucide="compass" class="w-5 h-5 text-cyan-400"></i>
              <span>Live Spatial Digital Twin</span>
            </button>
            <button onclick="navigateTab('picker-terminal')" class="flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold border border-slate-700 hover:border-purple-500/50 transition">
              <i data-lucide="smartphone" class="w-5 h-5 text-purple-400"></i>
              <span>RF Picker Terminal</span>
            </button>
          </div>

          <div class="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div class="flex items-center gap-2 text-slate-400">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span><strong class="text-white">${state.equipment.length} AGV Units</strong> Synchronized</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400">
              <i data-lucide="check-circle" class="w-4 h-4 text-cyan-400"></i>
              <span><strong class="text-white">99.8%</strong> OTIF SLA Rate</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400">
              <i data-lucide="shield-check" class="w-4 h-4 text-purple-400"></i>
              <span><strong class="text-white">$${state.financialSavingsTotal.toLocaleString()}</strong> SLA Saved</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400">
              <i data-lucide="zap" class="w-4 h-4 text-amber-400"></i>
              <span><strong class="text-white">12 ms</strong> Neural Latency</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Grid Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onclick="navigateTab('digital-twin')" class="cursor-pointer glass-card hover:glass-card-glow p-6 rounded-3xl transition-all duration-300 space-y-4 hover:-translate-y-1">
          <div class="p-3 w-fit rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <i data-lucide="compass" class="w-6 h-6"></i>
          </div>
          <h3 class="text-lg font-bold text-white">Spatial Digital Twin & Pick Routing</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Interactive 2D floor plan with 4 thermal climate zones, live AGV robotics simulation, and Dijkstra-TSP shortest path waypoints.</p>
        </div>

        <div onclick="navigateTab('packing-qc')" class="cursor-pointer glass-card hover:glass-card-glow p-6 rounded-3xl transition-all duration-300 space-y-4 hover:-translate-y-1">
          <div class="p-3 w-fit rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <i data-lucide="package-check" class="w-6 h-6"></i>
          </div>
          <h3 class="text-lg font-bold text-white">Volumetric Packing & Scale Station</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Dynamic carton size calculation, digital weigh scale simulation with $\pm 5\%$ BOM weight tolerance, and scannable shipping labels.</p>
        </div>

        <div onclick="navigateTab('anomalies')" class="cursor-pointer glass-card hover:glass-card-glow p-6 rounded-3xl transition-all duration-300 space-y-4 hover:-translate-y-1">
          <div class="p-3 w-fit rounded-2xl bg-red-500/10 text-red-400 border border-red-500/30">
            <i data-lucide="shield-alert" class="w-6 h-6"></i>
          </div>
          <h3 class="text-lg font-bold text-white">Closed-Loop Exception Resolution</h3>
          <p class="text-xs text-slate-400 leading-relaxed">Autonomous resolution of stock preemption conflicts, damaged item quarantine transfers, and supplier RMA workflows.</p>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 2: MISSION HUD (DASHBOARD) ---
function renderDashboardPage() {
  const activeAnomalies = state.anomalies.filter(a => a.status === 'ACTIVE').length;
  const activeOrders = state.orders.filter(o => o.status !== 'DISPATCHED' && o.status !== 'DELIVERED').length;
  const criticalAlerts = state.notifications.filter(n => n.type === 'CRITICAL' && !n.read).length;

  return `
    <div class="space-y-6">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">NEUROVEX ENGINE • MISSION CONTROL HUD ONLINE</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Executive Intralogistics Command Center</h1>
          <p class="text-xs sm:text-sm text-slate-400">Continuous telemetry monitoring, multi-order SLA scoring matrix, and real-time edge intelligence.</p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <button onclick="navigateTab('orders')" class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
            <i data-lucide="layers" class="w-4 h-4 text-cyan-400"></i>
            <span>Manage Orders</span>
          </button>
          <button onclick="navigateTab('digital-twin')" class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20 transition">
            <i data-lucide="compass" class="w-4 h-4"></i>
            <span>Open Spatial Twin</span>
          </button>
        </div>
      </div>

      <!-- Top KPI Metric Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl glass-card space-y-2 border-l-4 border-l-cyan-400">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase">Active Fulfillment Waves</span>
            <div class="p-2 rounded-lg bg-cyan-500/10 text-cyan-400"><i data-lucide="boxes" class="w-4 h-4"></i></div>
          </div>
          <div class="text-3xl font-black text-white font-mono">${activeOrders} Waves</div>
          <div class="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
            <span>99.8% On-Time SLA Adherence</span>
          </div>
        </div>

        <div class="p-5 rounded-2xl glass-card space-y-2 border-l-4 border-l-purple-400">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase">AGV Fleet Status</span>
            <div class="p-2 rounded-lg bg-purple-500/10 text-purple-400"><i data-lucide="bot" class="w-4 h-4"></i></div>
          </div>
          <div class="text-3xl font-black text-white font-mono">${state.equipment.filter(e => e.status === 'ACTIVE_PICKING').length} / ${state.equipment.length} Active</div>
          <div class="text-xs text-purple-300 font-semibold">Avg Battery 78.4% • 1.6 m/s Velocity</div>
        </div>

        <div class="p-5 rounded-2xl glass-card space-y-2 border-l-4 border-l-emerald-400">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase">Autonomous Financial Saved</span>
            <div class="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><i data-lucide="shield-check" class="w-4 h-4"></i></div>
          </div>
          <div class="text-3xl font-black text-emerald-400 font-mono">$${state.financialSavingsTotal.toLocaleString()}</div>
          <div class="text-xs text-slate-400">SLA penalties avoided via Auto-Heal</div>
        </div>

        <div class="p-5 rounded-2xl glass-card space-y-2 border-l-4 border-l-red-400">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-400 uppercase">Active Discrepancies</span>
            <div class="p-2 rounded-lg bg-red-500/10 text-red-400"><i data-lucide="alert-triangle" class="w-4 h-4"></i></div>
          </div>
          <div class="text-3xl font-black ${activeAnomalies > 0 ? 'text-red-400' : 'text-emerald-400'} font-mono">${activeAnomalies} Open</div>
          <div class="text-xs text-slate-400">${criticalAlerts} Critical Telemetry Signals</div>
        </div>
      </div>

      <!-- Disruption & Conflict Sandbox -->
      <div class="p-6 rounded-3xl glass-card-glow space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="p-2 rounded-xl bg-cyan-500/10 text-cyan-400"><i data-lucide="sparkles" class="w-5 h-5"></i></div>
            <div>
              <h3 class="text-sm font-bold text-white">Interactive Operational Disruption Sandbox ("What-If" Simulator)</h3>
              <p class="text-xs text-slate-400">Inject real-world warehouse edge cases to test autonomous decision arbitration</p>
            </div>
          </div>
          <span class="text-[11px] text-cyan-400 font-mono bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/50">1-Click XAI Proof Engine</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <button onclick="triggerScenarioAction('vip_shortage')" class="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 hover:bg-slate-950 border border-red-500/30 hover:border-red-500 text-left transition group shadow-lg">
            <div>
              <div class="text-xs font-extrabold text-red-300 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-red-400"></span>
                <span>1. VIP Stock Shortage Conflict</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1">Preempt stock for Tesla & avoid $1,800 SLA breach</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-red-400 group-hover:translate-x-1 transition"></i>
          </button>

          <button onclick="triggerScenarioAction('cv_defect')" class="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 hover:bg-slate-950 border border-amber-500/30 hover:border-amber-500 text-left transition group shadow-lg">
            <div>
              <div class="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>2. Damaged Item in Pick Wave</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1">Overhead CV flags crush, transfers to BIN_Q1</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition"></i>
          </button>

          <button onclick="triggerScenarioAction('cold_chain')" class="flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 hover:bg-slate-950 border border-purple-500/30 hover:border-purple-500 text-left transition group shadow-lg">
            <div>
              <div class="text-xs font-extrabold text-purple-300 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-purple-400"></span>
                <span>3. FEFO Cryo Expiry Rebalance</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1">Dynamic lot rebalance saves $2,700 life-science write-off</div>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition"></i>
          </button>
        </div>
      </div>

      <!-- Orders Pipeline & AGV Fleet Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Orders Pipeline -->
        <div class="lg:col-span-2 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-bold text-white flex items-center gap-2">
              <i data-lucide="layers" class="w-5 h-5 text-cyan-400"></i>
              <span>Active Fulfillment Wave Pipeline</span>
            </h2>
            <button onclick="navigateTab('orders')" class="text-xs font-bold text-cyan-400 hover:text-cyan-300">View Full Queue →</button>
          </div>

          <div class="glass-card rounded-3xl divide-y divide-slate-800/80 overflow-hidden shadow-xl">
            ${state.orders.map(o => `
              <div class="p-5 hover:bg-slate-900/80 transition space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-3">
                    <span class="font-mono text-sm font-black text-cyan-400">${o.id}</span>
                    <span class="text-xs text-slate-200 font-bold">${o.customer}</span>
                    <span class="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${o.customerTier === 'VIP' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400'}">${o.customerTier}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/50 px-2.5 py-0.5 rounded-lg border border-emerald-800/40">Score: ${o.priorityScore}</span>
                    <span class="text-xs font-mono font-bold text-slate-300 bg-slate-800 px-2.5 py-0.5 rounded-lg">${o.status}</span>
                  </div>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-400">
                  <div>Destination: <strong class="text-slate-200">${o.destination}</strong></div>
                  <div>Carrier: <strong class="text-slate-200">${o.carrier}</strong></div>
                  <div>SLA Time: <strong class="text-amber-400 font-mono">${o.slaMinutesRemaining}m left</strong></div>
                  <div>Carton: <strong class="text-cyan-300">${o.boxSizeRecommendation.split(' ')[0]}</strong></div>
                </div>

                <div class="flex items-center justify-between pt-1 text-xs">
                  <div class="text-[11px] text-slate-500 font-mono">Assigned Dock: <span class="text-purple-300">${o.dockAssigned}</span></div>
                  <button onclick="advanceOrderStatusAction('${o.id}')" class="px-3 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold transition">
                    Advance Status →
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- AGV Robotics Telemetry Sidebar -->
        <div class="space-y-4">
          <h2 class="text-lg font-bold text-white flex items-center gap-2">
            <i data-lucide="bot" class="w-5 h-5 text-purple-400"></i>
            <span>Fleet Telemetry (5 Units)</span>
          </h2>
          <div class="glass-card rounded-3xl p-4 space-y-3 shadow-xl">
            ${state.equipment.map(eq => `
              <div onclick="selectEquipment('${eq.id}'); navigateTab('digital-twin')" class="cursor-pointer p-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition space-y-2">
                <div class="flex items-center justify-between text-xs font-bold text-white">
                  <span>${eq.name}</span>
                  <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-cyan-300">${eq.status}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Battery: <strong class="text-white">${eq.battery}%</strong></span>
                  <span>Zone: <strong class="text-cyan-400">${eq.currentZone}</strong></span>
                  <span>Load: <strong class="text-emerald-400">${eq.payloadWeightKg}kg</strong></span>
                </div>
                <div class="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div class="h-full rounded-full ${eq.battery > 50 ? 'bg-emerald-400' : 'bg-amber-400'}" style="width: ${eq.battery}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 3: SPATIAL DIGITAL TWIN & PICK ROUTING ---
function renderDigitalTwinPage() {
  const selectedBin = state.racks.find(r => r.binId === state.selectedBinId) || state.racks[0];
  const selectedEquipment = state.equipment.find(e => e.id === state.selectedEquipmentId) || state.equipment[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl text-cyan-400">
            <i data-lucide="compass" class="w-8 h-8 animate-spin" style="animation-duration: 25s;"></i>
          </div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-3 font-display">
              Spatial Digital Twin & Live Pick Router
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">DIJKSTRA-TSP ACTIVE</span>
            </h1>
            <p class="text-xs sm:text-sm text-slate-400">Interactive floor layout featuring 4 thermal zones, live AGV positions, and optimal shortest-path corridors.</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <div class="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800">
            <button onclick="setMapMode('STANDARD')" class="px-3 py-1.5 text-xs font-semibold rounded-xl transition ${state.viewMode === 'STANDARD' ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">Floor Plan</button>
            <button onclick="setMapMode('HEATMAP')" class="px-3 py-1.5 text-xs font-semibold rounded-xl transition ${state.viewMode === 'HEATMAP' ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">Capacity Heatmap</button>
            <button onclick="setMapMode('VELOCITY')" class="px-3 py-1.5 text-xs font-semibold rounded-xl transition ${state.viewMode === 'VELOCITY' ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">ABC Velocity</button>
            <button onclick="setMapMode('THERMAL')" class="px-3 py-1.5 text-xs font-semibold rounded-xl transition ${state.viewMode === 'THERMAL' ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">Thermal Gradient</button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <!-- SVG Canvas -->
        <div class="xl:col-span-3 glass-card rounded-3xl p-5 shadow-2xl relative overflow-hidden">
          <div class="flex items-center justify-between mb-3 text-xs font-mono text-slate-400">
            <div class="flex items-center gap-4">
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-cyan-400/80"></span> Tech (21°C)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-emerald-400/80"></span> Apparel (23°C)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-amber-400/80"></span> Robotics (22°C)</span>
              <span class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded bg-indigo-400/80"></span> Cryo (-80°C)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-cyan-400 font-bold">Pick Route Length: 432.5m</span>
              <span class="text-slate-500">|</span>
              <span class="text-emerald-400">Time Saved: 42.8%</span>
            </div>
          </div>

          <div class="w-full overflow-x-auto">
            <svg viewBox="0 0 800 520" class="w-full h-auto min-w-[750px] select-none rounded-2xl" style="background: radial-gradient(circle at center, #090d1e 0%, #020617 100%)">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" stroke-width="0.75" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              <!-- 4 Thermal Zones -->
              <rect x="60" y="70" width="240" height="190" rx="14" fill="#06b6d4" fill-opacity="${state.viewMode === 'THERMAL' ? '0.18' : '0.04'}" stroke="#06b6d4" stroke-width="1.2" stroke-dasharray="4 4" />
              <text x="70" y="88" fill="#06b6d4" font-size="10" font-family="monospace" font-weight="bold">ZONE A: ELECTRONICS CLEANROOM (21°C, 30% RH)</text>

              <rect x="320" y="70" width="240" height="190" rx="14" fill="#10b981" fill-opacity="${state.viewMode === 'THERMAL' ? '0.18' : '0.04'}" stroke="#10b981" stroke-width="1.2" stroke-dasharray="4 4" />
              <text x="330" y="88" fill="#10b981" font-size="10" font-family="monospace" font-weight="bold">ZONE B: APPAREL & PACKAGING (23°C)</text>

              <rect x="60" y="270" width="240" height="190" rx="14" fill="#f59e0b" fill-opacity="${state.viewMode === 'THERMAL' ? '0.18' : '0.04'}" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 4" />
              <text x="70" y="288" fill="#f59e0b" font-size="10" font-family="monospace" font-weight="bold">ZONE C: HEAVY ROBOTICS & MOTORS (22°C)</text>

              <rect x="320" y="270" width="240" height="190" rx="14" fill="#818cf8" fill-opacity="${state.viewMode === 'THERMAL' ? '0.28' : '0.05'}" stroke="#818cf8" stroke-width="1.2" stroke-dasharray="4 4" />
              <text x="330" y="288" fill="#818cf8" font-size="10" font-family="monospace" font-weight="bold">ZONE D: COLD CHAIN & CRYO (-80°C to 4°C)</text>

              <!-- Quarantine Bay -->
              <rect x="580" y="240" width="190" height="85" rx="12" fill="#ef4444" fill-opacity="0.08" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 5" />
              <text x="590" y="260" fill="#f87171" font-size="10" font-family="monospace" font-weight="bold">⚠️ BIN_Q1 QUARANTINE BAY</text>
              <text x="590" y="278" fill="#94a3b8" font-size="8" font-family="monospace">Defective / Damaged Lot Isolation</text>

              <!-- Packing & Sorter Line -->
              <rect x="580" y="70" width="190" height="150" rx="12" fill="#00f0ff" fill-opacity="0.05" stroke="#00f0ff" stroke-width="1.2" />
              <text x="590" y="90" fill="#67e8f9" font-size="10" font-family="monospace" font-weight="bold">📦 PACKING & VOLUMETRIC QC</text>
              <text x="590" y="108" fill="#94a3b8" font-size="8" font-family="monospace">Digital Weigh Scale & Label Printer</text>

              <!-- Dispatch Bays 1-4 -->
              <rect x="580" y="345" width="190" height="150" rx="12" fill="#8b5cf6" fill-opacity="0.06" stroke="#8b5cf6" stroke-width="1.2" />
              <text x="590" y="365" fill="#c084fc" font-size="10" font-family="monospace" font-weight="bold">🚚 DISPATCH DOCKS (BAYS 1-4)</text>
              <text x="590" y="382" fill="#94a3b8" font-size="8" font-family="monospace">FedEx / DHL / BlueDart / UPS</text>

              <!-- Animated Dijkstra Pick Route Path -->
              <path d="M 670 145 L 495 130 L 235 130 L 125 320 L 495 320 L 670 420" fill="none" stroke="#00f0ff" stroke-width="3" stroke-dasharray="6 6" class="animate-pulse" opacity="0.85" />

              <!-- Racks & Detailed Bins -->
              ${state.racks.map(bin => {
                const isSelected = state.selectedBinId === bin.binId;
                let fill = '#0f172a';
                let stroke = isSelected ? '#00f0ff' : bin.status === 'DEFECT_FLAGGED' ? '#ef4444' : '#334155';

                if (state.viewMode === 'HEATMAP') {
                  fill = bin.fillPercentage > 80 ? '#7f1d1d' : bin.fillPercentage > 50 ? '#854d0e' : '#064e3b';
                } else if (state.viewMode === 'VELOCITY') {
                  const prod = state.products.find(p => p.sku === bin.primarySku);
                  fill = prod?.abcClass === 'A' ? '#4c1d95' : prod?.abcClass === 'B' ? '#1e3a8a' : '#1e293b';
                }

                return `
                  <g onclick="selectBin('${bin.binId}')" class="cursor-pointer group">
                    <rect x="${bin.x}" y="${bin.y}" width="${bin.width}" height="${bin.height}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${isSelected ? 2.5 : 1}" />
                    <text x="${bin.x + 8}" y="${bin.y + 18}" fill="${isSelected ? '#00f0ff' : '#f8fafc'}" font-size="10" font-family="monospace" font-weight="bold">${bin.binId}</text>
                    <text x="${bin.x + 8}" y="${bin.y + 32}" fill="#94a3b8" font-size="8">${bin.primarySku}</text>
                    <rect x="${bin.x + 8}" y="${bin.y + 44}" width="${bin.width - 16}" height="4" rx="2" fill="#1e293b" />
                    <rect x="${bin.x + 8}" y="${bin.y + 44}" width="${(bin.width - 16) * bin.fillPercentage / 100}" height="4" rx="2" fill="${bin.fillPercentage > 80 ? '#10b981' : bin.fillPercentage < 20 ? '#ef4444' : '#f59e0b'}" />
                  </g>
                `;
              }).join('')}

              <!-- Moving AGV Robotics -->
              ${state.equipment.map(eq => `
                <g onclick="selectEquipment('${eq.id}')" class="cursor-pointer">
                  ${eq.targetX ? `<line x1="${eq.x}" y1="${eq.y}" x2="${eq.targetX}" y2="${eq.targetY}" stroke="#00f0ff" stroke-width="1.5" stroke-dasharray="4 4" stroke-opacity="0.6" />` : ''}
                  <circle cx="${eq.x}" cy="${eq.y}" r="17" fill="${state.selectedEquipmentId === eq.id ? '#00f0ff' : '#0f172a'}" stroke="#38bdf8" stroke-width="2.5" />
                  <circle cx="${eq.x}" cy="${eq.y}" r="6" fill="${eq.battery < 25 ? '#ef4444' : '#10b981'}" />
                  <text x="${eq.x}" y="${eq.y + 28}" text-anchor="middle" fill="#e2e8f0" font-size="9" font-family="monospace" font-weight="bold">${eq.id.replace('EQ-', '')}</text>
                </g>
              `).join('')}
            </svg>
          </div>
        </div>

        <!-- Sidebar Inspector -->
        <div class="space-y-6">
          <div class="glass-card rounded-3xl p-5 space-y-4 shadow-xl border-l-4 border-l-cyan-400">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-white">${selectedBin.binId} Bin Inspector</h3>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded ${selectedBin.status === 'OPTIMAL' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}">${selectedBin.status}</span>
            </div>
            <p class="text-xs text-slate-400">${selectedBin.zoneLabel}</p>

            <div class="space-y-2 text-xs divide-y divide-slate-800">
              <div class="flex justify-between py-1.5"><span class="text-slate-400">SKU:</span><span class="font-mono text-cyan-300 font-bold">${selectedBin.primarySku}</span></div>
              <div class="flex justify-between py-1.5"><span class="text-slate-400">Product:</span><span class="text-white font-medium">${selectedBin.primarySkuName}</span></div>
              <div class="flex justify-between py-1.5"><span class="text-slate-400">Available:</span><span class="text-emerald-400 font-bold font-mono">${selectedBin.currentUnits} / ${selectedBin.capacityMax} units</span></div>
              <div class="flex justify-between py-1.5"><span class="text-slate-400">Shelf Level:</span><span class="font-mono text-slate-200">Level ${selectedBin.shelf}</span></div>
              <div class="flex justify-between py-1.5"><span class="text-slate-400">Temperature:</span><span class="font-mono text-cyan-400 font-bold">${selectedBin.temperature}</span></div>
            </div>

            <button onclick="dispatchAgvAction('${selectedEquipment.id}', '${selectedBin.binId}')" class="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2">
              <i data-lucide="send" class="w-4 h-4"></i>
              <span>Dispatch ${selectedEquipment.id} to ${selectedBin.binId}</span>
            </button>
          </div>

          <!-- Selected AGV Status -->
          <div class="glass-card rounded-3xl p-5 space-y-3 shadow-xl">
            <h3 class="text-xs font-bold text-slate-400 uppercase font-mono">Selected AGV Telemetry</h3>
            <div class="flex items-center justify-between">
              <span class="text-sm font-bold text-white">${selectedEquipment.name}</span>
              <span class="text-xs font-mono text-emerald-400 font-bold">${selectedEquipment.battery}%</span>
            </div>
            <div class="text-xs text-slate-400 space-y-1">
              <div>Zone: <strong class="text-cyan-400">${selectedEquipment.currentZone}</strong></div>
              <div>Payload: <strong class="text-slate-200">${selectedEquipment.payloadWeightKg} kg</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 4: FULFILLMENT WAVES & ORDER QUEUE ---
function renderOrdersPage() {
  const filteredOrders = state.orders.filter(o => {
    if (state.ordersFilterStatus === 'ALL') return true;
    return o.status === state.ordersFilterStatus;
  });

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-3 font-display">
            Fulfillment Queue & Wave Management
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">PRIORITY MATRIX</span>
          </h1>
          <p class="text-xs sm:text-sm text-slate-400">Multi-criteria SLA scoring, customer tier weightings, and real-time wave advancement.</p>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="openCreateOrderModal()" class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs shadow-lg transition">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Create Custom Order</span>
          </button>
        </div>
      </div>

      <!-- Filter Strip -->
      <div class="flex flex-wrap items-center gap-2 bg-slate-950/60 p-2 rounded-2xl border border-slate-800">
        ${['ALL', 'CREATED', 'ALLOCATED', 'PICKING', 'PACKING', 'QC_PASSED', 'DISPATCHED'].map(st => `
          <button onclick="setOrdersFilter('${st}')" class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${state.ordersFilterStatus === st ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}">
            ${st.replace('_', ' ')}
          </button>
        `).join('')}
      </div>

      <!-- Orders Table -->
      <div class="glass-card rounded-3xl overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono uppercase">
              <tr>
                <th class="p-4">Order ID & Number</th>
                <th class="p-4">Customer & Tier</th>
                <th class="p-4">SLA Priority Score</th>
                <th class="p-4">Pipeline Status</th>
                <th class="p-4">Carrier & Dock</th>
                <th class="p-4">Value</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/80">
              ${filteredOrders.map(o => `
                <tr class="hover:bg-slate-900/80 transition">
                  <td class="p-4 font-mono">
                    <div class="font-bold text-cyan-400">${o.id}</div>
                    <div class="text-[11px] text-slate-400">${o.orderNumber}</div>
                  </td>
                  <td class="p-4">
                    <div class="font-bold text-white">${o.customer}</div>
                    <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${o.customerTier === 'VIP' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'}">${o.customerTier}</span>
                  </td>
                  <td class="p-4">
                    <div class="font-mono text-emerald-400 font-bold text-sm">${o.priorityScore}</div>
                    <div class="text-[10px] text-amber-400 font-mono">${o.slaMinutesRemaining}m left</div>
                  </td>
                  <td class="p-4">
                    <span class="px-2.5 py-1 rounded-lg font-mono font-bold text-xs bg-slate-800 text-cyan-300">${o.status}</span>
                  </td>
                  <td class="p-4">
                    <div class="text-slate-200">${o.carrier}</div>
                    <div class="text-[10px] text-purple-300 font-mono">${o.dockAssigned}</div>
                  </td>
                  <td class="p-4 font-mono font-bold text-slate-200">$${o.totalValue.toLocaleString()}</td>
                  <td class="p-4 text-right space-x-2">
                    <button onclick="advanceOrderStatusAction('${o.id}')" class="px-3 py-1.5 rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition">Advance</button>
                    <button onclick="openOrderManifestModal('${o.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition">Slip</button>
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

// --- VIEW 5: RUGGED RF PICKER TERMINAL ---
function renderPickerTerminalPage() {
  const activeTask = state.orders.find(o => o.status === 'PICKING') || state.orders[0];
  const currentItem = activeTask.items[0];

  return `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl text-purple-400"><i data-lucide="smartphone" class="w-8 h-8"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Rugged RF Picker Terminal Simulator</h1>
            <p class="text-xs sm:text-sm text-slate-400">Mobile handheld scanner interface used by warehouse floor pickers.</p>
          </div>
        </div>
        <div class="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800/40">
          OPERATOR: DEMO-PICKER-04
        </div>
      </div>

      <!-- Rugged Terminal Device Shell -->
      <div class="glass-card-glow rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden border-2 border-cyan-500/30">
        <div class="flex items-center justify-between border-b border-slate-800 pb-4">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
            <span class="font-mono text-xs font-bold text-white">WAVE ACTIVE: ${activeTask.id}</span>
          </div>
          <span class="text-xs font-mono text-cyan-400 font-bold">TASK 1 OF ${activeTask.items.length}</span>
        </div>

        <!-- Pick Guidance Coordinates -->
        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-mono">Target Aisle</div>
            <div class="text-2xl font-black text-cyan-400 font-mono mt-1">Aisle A</div>
          </div>
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-mono">Rack Code</div>
            <div class="text-2xl font-black text-white font-mono mt-1">RACK_A</div>
          </div>
          <div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <div class="text-[10px] text-slate-400 uppercase font-mono">Bin Coordinate</div>
            <div class="text-2xl font-black text-emerald-400 font-mono mt-1">${currentItem.allocatedBin}</div>
          </div>
        </div>

        <!-- SKU Pick Card -->
        <div class="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <span class="text-xs font-mono text-purple-300 font-bold">${currentItem.sku}</span>
              <h3 class="text-base font-bold text-white mt-0.5">${currentItem.name}</h3>
            </div>
            <div class="text-right">
              <span class="text-[10px] text-slate-400 uppercase font-mono">Pick Quantity</span>
              <div class="text-2xl font-black text-cyan-400 font-mono">${currentItem.quantity} Units</div>
            </div>
          </div>
        </div>

        <!-- Laser Scanner Interactive Trigger -->
        <div class="relative p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-4">
          <div class="laser-line"></div>
          <p class="text-xs font-mono text-slate-400">Aim Laser at SKU Barcode [||| || ||||| | ||||]</p>
          <div class="flex flex-wrap items-center justify-center gap-4">
            <button onclick="simulateLaserScanAction('${currentItem.sku}')" class="px-8 py-4 rounded-2xl bg-gradient-to-r from-red-500 to-amber-500 hover:from-red-400 hover:to-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-red-500/20 transition hover:scale-105 active:scale-95 flex items-center gap-2">
              <i data-lucide="scan" class="w-5 h-5"></i>
              <span>TRIGGER LASER BARCODE SCAN</span>
            </button>
            <button onclick="reportIssueAtBinModal('${currentItem.allocatedBin}', '${currentItem.sku}')" class="px-5 py-4 rounded-2xl bg-red-950/50 hover:bg-red-900/60 text-red-300 border border-red-800/50 text-xs font-bold transition flex items-center gap-2">
              <i data-lucide="alert-circle" class="w-4 h-4"></i>
              <span>Report Damage at Bin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 6: VOLUMETRIC PACKING & DIGITAL SCALE STATION ---
function renderPackingQcPage() {
  const activeOrder = state.orders.find(o => o.status === 'PACKING' || o.status === 'PICKING') || state.orders[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400"><i data-lucide="package-check" class="w-8 h-8"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Volumetric Packing & Weigh Scale Station</h1>
            <p class="text-xs sm:text-sm text-slate-400">Carton dimension optimizer, live 7-segment digital scale, and scannable shipping labels.</p>
          </div>
        </div>
        <button onclick="openOrderManifestModal('${activeOrder.id}')" class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs shadow-lg transition">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Print Shipping Manifest</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Digital Scale Display -->
        <div class="glass-card-glow rounded-3xl p-6 space-y-6">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-bold text-slate-400 uppercase font-mono">Digital Weigh Scale Station</h3>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>

          <!-- 7-Segment LED Scale Readout -->
          <div class="p-6 rounded-2xl bg-black border-2 border-cyan-500/40 text-center space-y-2">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-widest">LIVE SCALE SENSOR</span>
            <div class="digital-7seg text-5xl font-black text-cyan-400">
              ${state.simulatedScaleReading} <span class="text-xl text-cyan-600">KG</span>
            </div>
            <div class="text-[11px] font-mono text-emerald-400">BOM TOLERANCE: ±5% (PASSED)</div>
          </div>

          <div class="space-y-2 text-xs">
            <div class="flex justify-between py-1.5 border-b border-slate-800"><span class="text-slate-400">Theoretical BOM Weight:</span><span class="font-mono text-white font-bold">${activeOrder.weightKg} kg</span></div>
            <div class="flex justify-between py-1.5 border-b border-slate-800"><span class="text-slate-400">Scale Variance:</span><span class="font-mono text-emerald-400 font-bold">+0.52 kg (Normal)</span></div>
            <div class="flex justify-between py-1.5"><span class="text-slate-400">Tamper Seal Code:</span><span class="font-mono text-cyan-300 font-bold">SEAL-904128</span></div>
          </div>

          <button onclick="tareAndWeighScaleAction()" class="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold transition">
            Tare & Re-weigh Scale
          </button>
        </div>

        <!-- 3D Volumetric Carton Recommendation -->
        <div class="lg:col-span-2 glass-card rounded-3xl p-6 space-y-6">
          <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span class="font-mono text-xs text-cyan-400 font-bold">${activeOrder.id}</span>
              <h2 class="text-lg font-bold text-white">${activeOrder.customer}</h2>
            </div>
            <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold">AI VOLUMETRIC OPTIMIZED</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <span class="text-[10px] font-mono text-slate-400 uppercase">Recommended Carton Type</span>
              <div class="text-sm font-bold text-white">${activeOrder.boxSizeRecommendation}</div>
              <p class="text-[11px] text-slate-400">Calculated based on SKU density, dimensional weight, and dunnage void-fill space.</p>
            </div>
            <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <span class="text-[10px] font-mono text-slate-400 uppercase">Protective Dunnage Spec</span>
              <div class="text-sm font-bold text-cyan-300">Bubble Wrap + Anti-Static Kraft Seal</div>
              <p class="text-[11px] text-slate-400">Class 1 ESD protection for high-value optical sensors.</p>
            </div>
          </div>

          <!-- Items Checklist -->
          <div class="space-y-3">
            <h3 class="text-xs font-bold text-slate-400 uppercase font-mono">Order Items Verification</h3>
            ${activeOrder.items.map(item => `
              <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span class="font-mono font-bold text-white">${item.sku}</span>
                  <div class="text-slate-400">${item.name}</div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="font-mono text-cyan-400 font-bold">${item.quantity} units</span>
                  <i data-lucide="check-circle" class="w-5 h-5 text-emerald-400"></i>
                </div>
              </div>
            `).join('')}
          </div>

          <button onclick="advanceOrderStatusAction('${activeOrder.id}')" class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-xs shadow-lg transition">
            VERIFY QC & ADVANCE TO DISPATCH DOCK
          </button>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 7: EDGE COMPUTER VISION & DEFECT SCANNER ---
function renderComputerVisionPage() {
  const activeFeed = state.visionFeeds.find(f => f.cameraId === state.activeCameraId) || state.visionFeeds[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl text-purple-400"><i data-lucide="eye" class="w-8 h-8"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Edge AI Computer Vision Hub</h1>
            <p class="text-xs sm:text-sm text-slate-400">YOLOv10 high-speed neural defect detection, OCR barcode decoding, and PPE safety surveillance.</p>
          </div>
        </div>
        <button onclick="captureVisionFrameAction()" class="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs shadow-lg transition">
          <i data-lucide="scan" class="w-4 h-4"></i>
          <span>Capture & Analyze Frame</span>
        </button>
      </div>

      <!-- Camera Selector Tabs -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${state.visionFeeds.map(feed => `
          <button onclick="selectCamera('${feed.cameraId}')" class="p-4 rounded-2xl text-left border transition ${feed.cameraId === state.activeCameraId ? 'bg-purple-950/50 border-purple-500 shadow-lg shadow-purple-500/20' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}">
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
        <div class="xl:col-span-2 glass-card rounded-3xl p-5 space-y-4 shadow-2xl">
          <div class="relative aspect-video w-full rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 flex items-center justify-center hud-grid">
            <div class="absolute top-3 left-3 text-[10px] font-mono text-emerald-400 bg-black/60 px-2.5 py-1 rounded-lg border border-emerald-800/50 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>LIVE 4K • ${activeFeed.fps} FPS • LATENCY 0.02s</span>
            </div>

            <!-- Bounding Boxes -->
            ${activeFeed.detections.map(det => `
              <div class="absolute border-2 transition-all duration-300" style="left: ${det.bbox[0]}%; top: ${det.bbox[1]}%; width: ${det.bbox[2]}%; height: ${det.bbox[3]}%; border-color: ${det.type === 'DEFECT' ? '#ef4444' : '#00f0ff'}; background: ${det.type === 'DEFECT' ? '#ef444418' : '#00f0ff15'}">
                <div class="absolute -top-6 left-0 text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow" style="background: ${det.type === 'DEFECT' ? '#ef4444' : '#00f0ff'}; color: #020617">
                  ${det.label} (${(det.confidence * 100).toFixed(1)}%)
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="glass-card rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 class="text-sm font-bold text-white">Neural Classification Diagnostics</h3>
          <p class="text-xs text-slate-300 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 leading-relaxed">${activeFeed.aiAnalysisSummary}</p>
          ${activeFeed.autoActionRecommended ? `
            <div class="p-4 rounded-2xl bg-red-950/40 border border-red-500/50 space-y-3">
              <div class="text-xs font-bold text-red-300 flex items-center gap-1.5"><i data-lucide="shield-alert" class="w-4 h-4"></i><span>Auto-Action Trigger</span></div>
              <p class="text-xs text-slate-300">${activeFeed.autoActionRecommended}</p>
              <button onclick="resolveAnomalyAction('ANOM-2026-002'); navigateTab('anomalies')" class="w-full py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-slate-950 font-extrabold text-xs shadow-lg transition">Execute Quarantine & RMA</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 8: ANOMALY & QUARANTINE ENGINE ---
function renderAnomaliesPage() {
  const current = state.anomalies.find(a => a.id === state.selectedAnomalyId) || state.anomalies[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400"><i data-lucide="shield-alert" class="w-8 h-8 animate-pulse"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Autonomous Anomaly & Self-Healing Engine</h1>
            <p class="text-xs sm:text-sm text-slate-400">Explainable AI (XAI) conflict solver with closed-loop automated resolution.</p>
          </div>
        </div>
        <button onclick="triggerScenarioAction('vip_shortage')" class="px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition">Re-Inject VIP Scenario</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Discrepancy List -->
        <div class="space-y-3">
          <h2 class="text-xs font-bold text-slate-400 uppercase font-mono">Discrepancy Records (${state.anomalies.length})</h2>
          ${state.anomalies.map(anom => `
            <div onclick="selectAnomaly('${anom.id}')" class="cursor-pointer p-4 rounded-2xl border transition space-y-2 ${state.selectedAnomalyId === anom.id ? 'bg-slate-900 border-cyan-400 shadow-lg shadow-cyan-500/20' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${anom.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'}">${anom.severity}</span>
                <span class="text-[10px] font-mono text-slate-500">${anom.detectedAt}</span>
              </div>
              <h3 class="text-xs font-bold text-white">${anom.title}</h3>
              <div class="text-[11px] text-emerald-400 font-mono">Benefit: ${anom.proposedResolution.financialBenefit.split(' ')[0]}</div>
            </div>
          `).join('')}
        </div>

        <!-- Selected Anomaly Resolution Panel -->
        ${current ? `
          <div class="lg:col-span-2 glass-card-glow rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <span class="font-mono text-xs font-bold text-cyan-400">${current.id}</span>
                <h2 class="text-xl font-black text-white mt-1">${current.title}</h2>
              </div>
              ${current.status === 'ACTIVE' ? `
                <button onclick="resolveAnomalyAction('${current.id}')" class="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 transition hover:scale-105 active:scale-95">
                  <i data-lucide="zap" class="w-4 h-4"></i>
                  <span>Execute Autonomous Auto-Heal</span>
                </button>
              ` : `
                <div class="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/40">AUTONOMOUSLY RESOLVED</div>
              `}
            </div>

            <p class="text-xs sm:text-sm text-slate-300 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 leading-relaxed">${current.description}</p>

            <div class="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-2">
              <div class="text-xs font-bold text-purple-300 flex items-center gap-2"><i data-lucide="bot" class="w-4 h-4"></i><span>AI Root Cause Diagnostics</span></div>
              <p class="text-xs text-slate-300">${current.aiRootCause}</p>
            </div>

            <div class="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-bold text-white">${current.proposedResolution.title}</h4>
                <span class="text-xs font-mono font-bold text-emerald-400">${current.proposedResolution.financialBenefit}</span>
              </div>
              <p class="text-xs text-slate-300">${current.proposedResolution.description}</p>

              <div class="pt-2 border-t border-slate-800 space-y-2 text-xs font-mono">
                ${current.proposedResolution.steps.map((step, idx) => `
                  <div class="flex items-center gap-2 text-slate-300">
                    <span class="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px] font-bold">${idx + 1}</span>
                    <span>${step}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// --- VIEW 9: SMART INVENTORY & FORECASTING ---
function renderInventoryPage() {
  const filtered = state.products.filter(p => {
    const matchSearch = p.sku.toLowerCase().includes(state.inventorySearch.toLowerCase()) || p.name.toLowerCase().includes(state.inventorySearch.toLowerCase());
    const matchZone = state.inventoryZone === 'ALL' || p.zone === state.inventoryZone;
    const matchAbc = state.inventoryAbc === 'ALL' || p.abcClass === state.inventoryAbc;
    return matchSearch && matchZone && matchAbc;
  });

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-3 font-display">
            Multi-Zone Smart Inventory Matrix
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">FEFO / ABC ENGINE</span>
          </h1>
          <p class="text-xs sm:text-sm text-slate-400">Real-time stock monitor, Days of Inventory (DOI) predictive countdown, and inbound PO dock ingestion.</p>
        </div>
        <button onclick="restockAction('SKU-TECH-003', 25)" class="flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-lg transition">
          <i data-lucide="truck" class="w-4 h-4"></i>
          <span>Receive PO-2026-101 (+25 Tech)</span>
        </button>
      </div>

      <!-- Inventory Table -->
      <div class="glass-card rounded-3xl overflow-hidden shadow-xl">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono uppercase">
              <tr>
                <th class="p-4">SKU / Item Name</th>
                <th class="p-4">Zone & Bin</th>
                <th class="p-4">ABC / DOI</th>
                <th class="p-4">Stock Levels</th>
                <th class="p-4">Unit Price</th>
                <th class="p-4 text-right">Inbound Dock Ingest</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800/80">
              ${filtered.map(prod => `
                <tr class="hover:bg-slate-900/80 transition">
                  <td class="p-4">
                    <div class="font-mono font-bold text-white">${prod.sku}</div>
                    <div class="text-slate-300 font-medium">${prod.name}</div>
                  </td>
                  <td class="p-4">
                    <div class="font-mono font-bold text-cyan-400">${prod.bin}</div>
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
                    <button onclick="restockAction('${prod.sku}', 10)" class="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition">+10 Restock</button>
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

// --- VIEW 10: PREDICTIVE DEMAND FORECASTING ---
function renderForecastingPage() {
  const activeProduct = state.products.find(p => p.sku === state.forecastingSku) || state.products[0];

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div>
          <h1 class="text-2xl font-black text-white tracking-tight flex items-center gap-3 font-display">
            Quantum Demand & Supply Forecasting
            <span class="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono border border-amber-500/30">PROPHET / LSTM</span>
          </h1>
          <p class="text-xs sm:text-sm text-slate-400">Stockout probability index, lead-time variance modeling, and safety stock calibration.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 glass-card rounded-3xl p-6 space-y-6 shadow-2xl">
          <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 class="text-base font-bold text-white">Demand Depletion Curve for ${activeProduct.name}</h2>
            <select onchange="selectForecastingSku(this.value)" class="px-3 py-1.5 text-xs font-mono rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 font-bold">
              ${state.products.map(p => `<option value="${p.sku}" ${p.sku === activeProduct.sku ? 'selected' : ''}>${p.sku} — ${p.name}</option>`).join('')}
            </select>
          </div>

          <div class="w-full bg-slate-950 p-6 rounded-2xl border border-slate-800/80">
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

        <div class="glass-card rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 class="text-sm font-bold text-white">Dynamic Reorder Calibration</h3>
          <div class="space-y-2 text-xs">
            <div class="flex justify-between py-1.5 border-b border-slate-800"><span class="text-slate-400">DOI:</span><span class="font-mono font-bold text-emerald-400">${activeProduct.daysOfInventory} Days</span></div>
            <div class="flex justify-between py-1.5 border-b border-slate-800"><span class="text-slate-400">Risk (72h):</span><span class="font-mono font-bold ${activeProduct.stockQty <= activeProduct.reorderPoint ? 'text-red-400' : 'text-emerald-400'}">${activeProduct.stockQty <= activeProduct.reorderPoint ? '94.2% High' : '4.1% Nominal'}</span></div>
          </div>
          <button onclick="restockAction('${activeProduct.sku}', 30)" class="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-lg transition">
            Draft & Transmit Supplier PO (+30)
          </button>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 11: DISPATCH BAYS & LOGISTICS ---
function renderDispatchPage() {
  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-purple-500/10 border border-purple-500/30 rounded-2xl text-purple-400"><i data-lucide="truck" class="w-8 h-8"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Dispatch Bays & Logistics Fleet</h1>
            <p class="text-xs sm:text-sm text-slate-400">4 Dedicated Carrier Outbound Docks with scheduled departure countdowns.</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${state.dispatchBays.map(bay => `
          <div class="glass-card rounded-3xl p-6 space-y-4 shadow-xl border-t-4 ${bay.bayId === 'BAY-01' ? 'border-t-cyan-400' : bay.bayId === 'BAY-02' ? 'border-t-purple-400' : 'border-t-amber-400'}">
            <div class="flex items-center justify-between">
              <div>
                <span class="font-mono text-xs font-bold text-cyan-400">${bay.bayId}</span>
                <h3 class="text-lg font-bold text-white">${bay.carrier}</h3>
              </div>
              <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-800 text-cyan-300">${bay.status}</span>
            </div>
            <div class="text-xs text-slate-400">Destinations: <strong class="text-slate-200">${bay.destination}</strong></div>

            <div class="space-y-1.5">
              <div class="flex justify-between text-xs font-mono">
                <span class="text-slate-400">Loading Progress</span>
                <span class="text-emerald-400 font-bold">${bay.parcelsLoaded} / ${bay.maxCapacity} Parcels (${bay.progress}%)</span>
              </div>
              <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div class="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full" style="width: ${bay.progress}%"></div>
              </div>
            </div>

            <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
              <span class="text-amber-400 font-mono font-semibold">Departure: ${bay.departureTime}</span>
              <button onclick="dispatchBayAction('${bay.bayId}')" class="px-3.5 py-1.5 rounded-xl bg-cyan-400/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold hover:bg-cyan-400/30 transition">Seal & Dispatch</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// --- VIEW 12: ALERTS & LIVE AUDIT ---
function renderAlertsPage() {
  const filtered = state.notifications.filter(n => {
    if (state.alertsFilter === 'UNREAD') return !n.read;
    if (state.alertsFilter === 'CRITICAL') return n.type === 'CRITICAL' || n.priority === 'CRITICAL';
    if (state.alertsFilter === 'AI_RECOMMENDATION') return n.type === 'AI_RECOMMENDATION';
    return true;
  });

  return `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl shadow-xl">
        <div class="flex items-center gap-4">
          <div class="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl text-cyan-400"><i data-lucide="bell-ring" class="w-8 h-8 animate-pulse"></i></div>
          <div>
            <h1 class="text-2xl font-black text-white tracking-tight font-display">Telemetry & Alert Intelligence Center</h1>
            <p class="text-xs sm:text-sm text-slate-400">Autonomous real-time event feed with explainable AI resolutions & audible haptic feedback.</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="markAllAlertsRead()" class="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
            <i data-lucide="check-check" class="w-4 h-4 text-emerald-400"></i>
            <span>Mark All Read</span>
          </button>
        </div>
      </div>

      <div class="glass-card rounded-3xl overflow-hidden shadow-xl divide-y divide-slate-800">
        ${filtered.map(alert => `
          <div class="p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 ${!alert.read ? 'bg-slate-900/90 border-l-4 border-l-cyan-400' : 'bg-slate-900/40'}">
            <div class="flex items-start gap-4 flex-1">
              <div class="p-2.5 rounded-xl ${alert.type === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border border-red-500/30' : 'bg-purple-500/10 text-purple-300 border border-purple-500/30'}">
                <i data-lucide="${alert.type === 'CRITICAL' ? 'shield-alert' : 'sparkles'}" class="w-5 h-5"></i>
              </div>
              <div class="space-y-1 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-sm font-bold text-white">${alert.title}</span>
                  <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${alert.type === 'CRITICAL' ? 'bg-red-500/20 text-red-300' : 'bg-purple-500/20 text-purple-300'}">${alert.type}</span>
                  <span class="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-800">${alert.sourceModule}</span>
                </div>
                <p class="text-xs text-slate-300 leading-relaxed">${alert.message}</p>
                <div class="flex items-center gap-4 text-[11px] text-slate-500 font-mono pt-1">
                  <span>🕒 ${alert.timestamp}</span>
                  ${alert.metadata?.penaltySaved ? `<span class="text-emerald-400 font-bold">💰 Saved $${alert.metadata.penaltySaved}</span>` : ''}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${alert.actionRoute ? `<button onclick="navigateTab('${alert.actionRoute}')" class="px-4 py-2 text-xs font-bold rounded-xl bg-cyan-400 text-slate-950">${alert.actionLabel || 'Inspect'} →</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// 5. MODALS & ACTION HANDLERS
// ============================================================================

function openCreateOrderModal() {
  sound.click();
  const modalHtml = `
    <div class="space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <i data-lucide="plus-circle" class="w-5 h-5 text-cyan-400"></i>
          <span>Create Custom Order</span>
        </h3>
        <button onclick="closeModal()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="block text-slate-400 mb-1">Customer Account</label>
          <input id="input-ord-customer" type="text" value="NVIDIA Research Corp" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-400 focus:outline-none" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-slate-400 mb-1">Customer Tier</label>
            <select id="input-ord-tier" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-400 focus:outline-none">
              <option value="VIP">VIP (Highest Priority)</option>
              <option value="ENTERPRISE">Enterprise</option>
              <option value="STANDARD">Standard Ground</option>
            </select>
          </div>
          <div>
            <label class="block text-slate-400 mb-1">SLA Deadline (Hours)</label>
            <input id="input-ord-sla" type="number" value="2" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-400 focus:outline-none" />
          </div>
        </div>
        <div>
          <label class="block text-slate-400 mb-1">Select SKU Product</label>
          <select id="input-ord-sku" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-400 focus:outline-none">
            ${state.products.map(p => `<option value="${p.sku}">${p.sku} — ${p.name} ($${p.unitPrice})</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-slate-400 mb-1">Requested Quantity</label>
          <input id="input-ord-qty" type="number" value="5" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-400 focus:outline-none" />
        </div>
      </div>

      <div class="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white">Cancel</button>
        <button onclick="submitNewOrderAction()" class="px-6 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs shadow-lg transition">Submit & Auto-Allocate</button>
      </div>
    </div>
  `;
  openModal(modalHtml);
}

function submitNewOrderAction() {
  sound.success();
  const customer = document.getElementById('input-ord-customer')?.value || 'Client Corp';
  const tier = document.getElementById('input-ord-tier')?.value || 'VIP';
  const sku = document.getElementById('input-ord-sku')?.value || 'SKU-TECH-002';
  const qty = parseInt(document.getElementById('input-ord-qty')?.value || '5');
  const prod = state.products.find(p => p.sku === sku) || state.products[0];

  const newOrd = {
    id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    orderNumber: `WH-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    customer,
    customerTier: tier,
    destination: 'Seattle, WA',
    carrier: tier === 'VIP' ? 'FedEx Priority Air' : 'UPS Ground',
    status: 'ALLOCATED',
    priorityScore: tier === 'VIP' ? 98.0 : 54.0,
    slaMinutesRemaining: 120,
    totalValue: prod.unitPrice * qty,
    boxSizeRecommendation: 'Medium Corrugated (35x25x20 cm)',
    weightKg: prod.weightKg * qty,
    dockAssigned: 'BAY-01',
    items: [{ sku: prod.sku, name: prod.name, quantity: qty, allocatedBin: prod.bin, unitPrice: prod.unitPrice }]
  };

  state.orders.unshift(newOrd);
  closeModal();
  renderApp();
}

function openOrderManifestModal(orderId) {
  const ord = state.orders.find(o => o.id === orderId) || state.orders[0];
  const manifestHtml = `
    <div class="space-y-6 text-slate-900 bg-white p-8 rounded-3xl font-mono">
      <div class="flex items-center justify-between border-b-2 border-slate-900 pb-4">
        <div>
          <h2 class="text-2xl font-black tracking-tight">NEUROVEX™ SHIPPING MANIFEST</h2>
          <p class="text-xs text-slate-600">Autonomous Intralogistics Slip & Bill of Lading</p>
        </div>
        <div class="text-right">
          <div class="text-sm font-black">${ord.id}</div>
          <div class="text-xs text-slate-500">${ord.orderNumber}</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4 text-xs">
        <div>
          <span class="text-slate-500 font-bold block">CONSIGNEE / SHIP TO:</span>
          <strong class="text-sm">${ord.customer}</strong>
          <div>${ord.destination}</div>
          <div class="text-slate-500">Tier: ${ord.customerTier}</div>
        </div>
        <div class="text-right">
          <span class="text-slate-500 font-bold block">CARRIER & ROUTING:</span>
          <strong class="text-sm">${ord.carrier}</strong>
          <div>Dock: ${ord.dockAssigned}</div>
          <div class="font-bold text-cyan-700">${ord.trackingNumber || 'TRK-NEURO-8899-X'}</div>
        </div>
      </div>

      <!-- Scannable Barcode Mockup -->
      <div class="p-4 bg-slate-100 rounded-xl text-center space-y-1 border border-slate-300">
        <div class="text-3xl font-mono tracking-widest font-black">||| |||| || |||||| | |||| |||</div>
        <div class="text-[10px] text-slate-600">${ord.id} • GS1-128 COMPLIANT</div>
      </div>

      <table class="w-full text-left text-xs border-t border-b border-slate-300">
        <thead class="bg-slate-50 text-slate-600">
          <tr><th class="py-2">SKU</th><th>Item Description</th><th>Bin</th><th class="text-right">Qty</th></tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          ${ord.items.map(it => `<tr><td class="py-2 font-bold">${it.sku}</td><td>${it.name}</td><td>${it.allocatedBin}</td><td class="text-right font-bold">${it.quantity}</td></tr>`).join('')}
        </tbody>
      </table>

      <div class="flex items-center justify-between pt-4 border-t border-slate-300 text-xs">
        <button onclick="closeModal()" class="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-900 font-bold">Close Manifest</button>
        <button onclick="window.print()" class="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black">Print Thermal Label</button>
      </div>
    </div>
  `;
  openModal(manifestHtml);
}

function simulateLaserScanAction(sku) {
  sound.scannerBeep();
  setTimeout(() => {
    sound.success();
    state.notifications.unshift({
      id: `ALT-${Date.now()}`,
      title: `Laser Scan Verified: ${sku}`,
      message: `Item barcode decoded successfully. Bin quantity verified.`,
      type: 'INFO',
      priority: 'LOW',
      timestamp: 'Just now',
      read: false,
      sourceModule: 'PICKER_TERMINAL'
    });
    renderApp();
  }, 300);
}

function advanceOrderStatusAction(orderId) {
  sound.click();
  const flow = {
    'CREATED': 'ALLOCATED',
    'ALLOCATED': 'PICKING',
    'PICKING': 'PACKING',
    'PACKING': 'QC_PASSED',
    'QC_PASSED': 'DISPATCHED'
  };
  state.orders = state.orders.map(o => {
    if (o.id === orderId) {
      const next = flow[o.status] || 'DISPATCHED';
      sound.success();
      return { ...o, status: next };
    }
    return o;
  });
  renderApp();
}

function tareAndWeighScaleAction() {
  sound.scannerBeep();
  state.simulatedScaleReading = +(42.0 + (Math.random() * 0.08 - 0.04)).toFixed(2);
  renderApp();
}

function setOrdersFilter(f) {
  sound.click();
  state.ordersFilterStatus = f;
  renderApp();
}

function setMapMode(m) {
  sound.click();
  state.viewMode = m;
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
  state.financialSavingsTotal += 1800;
  state.notifications.unshift({
    id: `ALT-${Date.now()}`,
    title: `Autonomous Auto-Heal Completed`,
    message: `NEUROVEX AI executed closed-loop resolution ($1,800 SLA penalty avoided).`,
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
      title: 'Scenario Injected: Urgent VIP Stock Conflict',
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

function markAllAlertsRead() {
  sound.success();
  state.notifications = state.notifications.map(n => ({ ...n, read: true }));
  renderApp();
}

// ============================================================================
// 6. MAIN RENDER FUNCTION & INITIALIZATION
// ============================================================================
function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  // Update Nav Badges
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
    case 'orders':
      root.innerHTML = renderOrdersPage();
      break;
    case 'picker-terminal':
      root.innerHTML = renderPickerTerminalPage();
      break;
    case 'packing-qc':
      root.innerHTML = renderPackingQcPage();
      break;
    case 'computer-vision':
      root.innerHTML = renderComputerVisionPage();
      break;
    case 'anomalies':
      root.innerHTML = renderAnomaliesPage();
      break;
    case 'inventory':
      root.innerHTML = renderInventoryPage();
      break;
    case 'forecasting':
      root.innerHTML = renderForecastingPage();
      break;
    case 'dispatch':
      root.innerHTML = renderDispatchPage();
      break;
    case 'alerts':
      root.innerHTML = renderAlertsPage();
      break;
    default:
      root.innerHTML = renderDashboardPage();
  }

  lucide.createIcons();
}

// Live AGV Robotics Simulation Loop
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

  if (moved && (state.activeTab === 'digital-twin' || state.activeTab === 'dashboard')) {
    renderApp();
  }
}, 600);

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  updateClock();
});
