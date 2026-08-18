export interface EquipmentItem {
  id: string;
  name: string;
  type: 'AGV' | 'FORKLIFT' | 'CONVEYOR' | 'DRONE' | 'CHARGER';
  status: 'ACTIVE_PICKING' | 'IDLE' | 'CHARGING' | 'MAINTENANCE' | 'TRANSIT';
  battery: number;
  speedMps: number;
  healthPercent: number;
  currentZone: 'ZONE_A' | 'ZONE_B' | 'ZONE_C' | 'ZONE_D' | 'STAGING' | 'CHARGING_BAY';
  x: number; // grid coordinate or pixel on 2D map
  y: number;
  targetX?: number;
  targetY?: number;
  assignedOrder?: string;
  assignedRoute?: string[];
  payloadWeightKg: number;
  maxPayloadKg: number;
  totalDistanceTodayKm: number;
  lastMaintenance: string;
}

export const initialEquipment: EquipmentItem[] = [
  {
    id: 'EQ-AGV-01',
    name: 'AGV Alpha (Kuka KMP 600P)',
    type: 'AGV',
    status: 'ACTIVE_PICKING',
    battery: 94,
    speedMps: 1.6,
    healthPercent: 99,
    currentZone: 'ZONE_A',
    x: 180,
    y: 220,
    targetX: 340,
    targetY: 220,
    assignedOrder: 'ORD-9901',
    assignedRoute: ['STAGING', 'BIN_A2', 'BIN_A4', 'PACKING_01'],
    payloadWeightKg: 42.5,
    maxPayloadKg: 600,
    totalDistanceTodayKm: 14.8,
    lastMaintenance: '2026-08-10'
  },
  {
    id: 'EQ-AGV-02',
    name: 'AGV Bravo (Fetch Robotics)',
    type: 'AGV',
    status: 'ACTIVE_PICKING',
    battery: 82,
    speedMps: 1.4,
    healthPercent: 97,
    currentZone: 'ZONE_B',
    x: 420,
    y: 310,
    targetX: 520,
    targetY: 180,
    assignedOrder: 'ORD-9892',
    assignedRoute: ['STAGING', 'BIN_B1', 'BIN_B3', 'PACKING_02'],
    payloadWeightKg: 78.0,
    maxPayloadKg: 500,
    totalDistanceTodayKm: 18.2,
    lastMaintenance: '2026-08-05'
  },
  {
    id: 'EQ-AGV-03',
    name: 'AGV Gamma (MiR 250)',
    type: 'AGV',
    status: 'CHARGING',
    battery: 28,
    speedMps: 0.0,
    healthPercent: 93,
    currentZone: 'CHARGING_BAY',
    x: 90,
    y: 420,
    targetX: 90,
    targetY: 420,
    payloadWeightKg: 0,
    maxPayloadKg: 250,
    totalDistanceTodayKm: 22.1,
    lastMaintenance: '2026-07-28'
  },
  {
    id: 'EQ-AGV-04',
    name: 'AGV Delta (Omron LD-90)',
    type: 'AGV',
    status: 'IDLE',
    battery: 89,
    speedMps: 0.0,
    healthPercent: 100,
    currentZone: 'STAGING',
    x: 640,
    y: 380,
    targetX: 640,
    targetY: 380,
    payloadWeightKg: 0,
    maxPayloadKg: 100,
    totalDistanceTodayKm: 9.4,
    lastMaintenance: '2026-08-14'
  },
  {
    id: 'EQ-FL-01',
    name: 'Heavy Forklift Jungheinrich EFG',
    type: 'FORKLIFT',
    status: 'TRANSIT',
    battery: 76,
    speedMps: 2.8,
    healthPercent: 96,
    currentZone: 'ZONE_C',
    x: 580,
    y: 120,
    targetX: 740,
    targetY: 120,
    assignedOrder: 'PO-2026-101',
    payloadWeightKg: 420.0,
    maxPayloadKg: 2500,
    totalDistanceTodayKm: 28.6,
    lastMaintenance: '2026-08-01'
  },
  {
    id: 'EQ-CV-01',
    name: 'High-Speed Sorter Conveyor Line 1',
    type: 'CONVEYOR',
    status: 'ACTIVE_PICKING',
    battery: 100,
    speedMps: 2.2,
    healthPercent: 98,
    currentZone: 'ZONE_A',
    x: 350,
    y: 480,
    payloadWeightKg: 140.0,
    maxPayloadKg: 1200,
    totalDistanceTodayKm: 95.0,
    lastMaintenance: '2026-08-12'
  }
];
