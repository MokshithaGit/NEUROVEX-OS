export interface RackBin {
  binId: string;
  rackId: string;
  zone: 'ZONE_A' | 'ZONE_B' | 'ZONE_C' | 'ZONE_D' | 'QUARANTINE' | 'STAGING';
  zoneLabel: string;
  temperature: string;
  shelf: number;
  capacityMax: number;
  currentUnits: number;
  fillPercentage: number;
  primarySku: string;
  primarySkuName: string;
  x: number;
  y: number;
  width: number;
  height: number;
  status: 'OPTIMAL' | 'NEAR_EMPTY' | 'HIGH_CONGESTION' | 'DEFECT_FLAGGED';
}

export const initialRacks: RackBin[] = [
  // Zone A: Tech & High-Value Electronics
  { binId: 'BIN_A1', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 1, capacityMax: 100, currentUnits: 84, fillPercentage: 84, primarySku: 'SKU-TECH-002', primarySkuName: 'Jetson Orin Compute Modules', x: 80, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_A2', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 2, capacityMax: 50, currentUnits: 7, fillPercentage: 14, primarySku: 'SKU-TECH-003', primarySkuName: '4K Ultra-HD Vision Sensors', x: 190, y: 100, width: 90, height: 60, status: 'NEAR_EMPTY' },
  { binId: 'BIN_A3', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 3, capacityMax: 80, currentUnits: 65, fillPercentage: 81, primarySku: 'SKU-TECH-004', primarySkuName: 'RF Transceivers', x: 80, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_A4', rackId: 'RACK_A', zone: 'ZONE_A', zoneLabel: 'Tech Zone (Humidity Ctrl)', temperature: '21°C', shelf: 4, capacityMax: 60, currentUnits: 48, fillPercentage: 80, primarySku: 'SKU-TECH-001', primarySkuName: 'LiDAR Sensors', x: 190, y: 180, width: 90, height: 60, status: 'OPTIMAL' },

  // Zone B: Apparel & Fast Consumables
  { binId: 'BIN_B1', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 1, capacityMax: 400, currentUnits: 320, fillPercentage: 80, primarySku: 'SKU-APP-001', primarySkuName: 'High-Vis Safety Vests', x: 340, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_B2', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 2, capacityMax: 500, currentUnits: 380, fillPercentage: 76, primarySku: 'SKU-APP-002', primarySkuName: 'Kevlar Safety Gloves', x: 450, y: 100, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_B3', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 3, capacityMax: 300, currentUnits: 260, fillPercentage: 86, primarySku: 'SKU-APP-004', primarySkuName: 'Barcoding Labels Roll', x: 340, y: 180, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_B4', rackId: 'RACK_B', zone: 'ZONE_B', zoneLabel: 'Apparel & Packaging', temperature: '23°C', shelf: 4, capacityMax: 250, currentUnits: 210, fillPercentage: 84, primarySku: 'SKU-APP-009', primarySkuName: 'Insulation Foam Roll', x: 450, y: 180, width: 90, height: 60, status: 'DEFECT_FLAGGED' },

  // Zone C: Heavy Industrial & Robotics
  { binId: 'BIN_C1', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 1, capacityMax: 200, currentUnits: 140, fillPercentage: 70, primarySku: 'SKU-IND-004', primarySkuName: 'Stepper Motors 24V', x: 80, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_C2', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 2, capacityMax: 150, currentUnits: 110, fillPercentage: 73, primarySku: 'SKU-IND-005', primarySkuName: 'Servo Drives 48V', x: 190, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_C3', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 3, capacityMax: 100, currentUnits: 45, fillPercentage: 45, primarySku: 'SKU-IND-006', primarySkuName: 'Hydraulic Couplers', x: 80, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_C4', rackId: 'RACK_C', zone: 'ZONE_C', zoneLabel: 'Heavy Robotics & Motors', temperature: '22°C', shelf: 4, capacityMax: 80, currentUnits: 62, fillPercentage: 77, primarySku: 'SKU-IND-007', primarySkuName: 'Pneumatic Actuators', x: 190, y: 370, width: 90, height: 60, status: 'OPTIMAL' },

  // Zone D: Cold Chain Bio / Pharma
  { binId: 'BIN_D1', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Deep Freeze (-80°C Cryo)', temperature: '-80°C', shelf: 1, capacityMax: 50, currentUnits: 36, fillPercentage: 72, primarySku: 'SKU-COLD-001', primarySkuName: 'Cryogenic Vials', x: 340, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_D2', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 2, capacityMax: 120, currentUnits: 98, fillPercentage: 81, primarySku: 'SKU-COLD-003', primarySkuName: 'Vaccine Stabilizers', x: 450, y: 290, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_D3', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Refrigerated Cold Room (4°C)', temperature: '4°C', shelf: 3, capacityMax: 150, currentUnits: 115, fillPercentage: 76, primarySku: 'SKU-COLD-002', primarySkuName: 'Enzyme Buffer Kit', x: 340, y: 370, width: 90, height: 60, status: 'OPTIMAL' },
  { binId: 'BIN_D4', rackId: 'RACK_D', zone: 'ZONE_D', zoneLabel: 'Temperature Monitored (15°C)', temperature: '15°C', shelf: 4, capacityMax: 200, currentUnits: 170, fillPercentage: 85, primarySku: 'SKU-COLD-004', primarySkuName: 'Specialty Reagents', x: 450, y: 370, width: 90, height: 60, status: 'OPTIMAL' }
];
