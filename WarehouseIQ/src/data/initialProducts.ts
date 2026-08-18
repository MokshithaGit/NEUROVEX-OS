export interface ProductItem {
  sku: string;
  name: string;
  category: 'Tech & Electronics' | 'Cold Chain Life Science' | 'Industrial & Robotics' | 'Apparel & Safety';
  zone: 'ZONE_A' | 'ZONE_B' | 'ZONE_C' | 'ZONE_D';
  bin: string;
  stockQty: number;
  allocatedQty: number;
  availableQty: number;
  reorderPoint: number;
  safetyStock: number;
  dailyVelocity: number;
  daysOfInventory: number;
  abcClass: 'A' | 'B' | 'C';
  unitPrice: number;
  weightKg: number;
  dimensionsCm: string;
  supplier: string;
  leadTimeDays: number;
  expiryDate?: string;
  quarantinedQty?: number;
}

export const initialProducts: ProductItem[] = [
  {
    sku: 'SKU-TECH-001',
    name: 'Industrial LiDAR Transceiver',
    category: 'Tech & Electronics',
    zone: 'ZONE_A',
    bin: 'BIN_A4',
    stockQty: 48,
    allocatedQty: 14,
    availableQty: 34,
    reorderPoint: 20,
    safetyStock: 10,
    dailyVelocity: 6.2,
    daysOfInventory: 7.7,
    abcClass: 'A',
    unitPrice: 1425.00,
    weightKg: 1.2,
    dimensionsCm: '18 x 14 x 10',
    supplier: 'Ouster Opto-Sensors',
    leadTimeDays: 3
  },
  {
    sku: 'SKU-TECH-002',
    name: 'Embedded AI Compute Module (Jetson Orin)',
    category: 'Tech & Electronics',
    zone: 'ZONE_A',
    bin: 'BIN_A1',
    stockQty: 84,
    allocatedQty: 18,
    availableQty: 66,
    reorderPoint: 30,
    safetyStock: 15,
    dailyVelocity: 11.5,
    daysOfInventory: 7.3,
    abcClass: 'A',
    unitPrice: 800.00,
    weightKg: 0.65,
    dimensionsCm: '12 x 10 x 6',
    supplier: 'NVIDIA Enterprise Supply',
    leadTimeDays: 4
  },
  {
    sku: 'SKU-TECH-003',
    name: '4K Ultra-HD Vision Sensor',
    category: 'Tech & Electronics',
    zone: 'ZONE_A',
    bin: 'BIN_A2',
    stockQty: 7,
    allocatedQty: 7,
    availableQty: 0,
    reorderPoint: 25,
    safetyStock: 12,
    dailyVelocity: 8.4,
    daysOfInventory: 0.8,
    abcClass: 'A',
    unitPrice: 850.00,
    weightKg: 0.82,
    dimensionsCm: '14 x 12 x 8',
    supplier: 'Sony Image Systems',
    leadTimeDays: 2
  },
  {
    sku: 'SKU-COLD-001',
    name: 'Cryogenic Sample Containers (-80°C)',
    category: 'Cold Chain Life Science',
    zone: 'ZONE_D',
    bin: 'BIN_D1',
    stockQty: 36,
    allocatedQty: 20,
    availableQty: 16,
    reorderPoint: 25,
    safetyStock: 15,
    dailyVelocity: 9.0,
    daysOfInventory: 4.0,
    abcClass: 'A',
    unitPrice: 990.00,
    weightKg: 2.4,
    dimensionsCm: '30 x 24 x 20',
    supplier: 'Thermo Scientific Bio',
    leadTimeDays: 2,
    expiryDate: '2026-09-30'
  },
  {
    sku: 'SKU-COLD-002',
    name: 'Enzyme Buffer Kit (Refrigerated 4°C)',
    category: 'Cold Chain Life Science',
    zone: 'ZONE_D',
    bin: 'BIN_D3',
    stockQty: 115,
    allocatedQty: 15,
    availableQty: 100,
    reorderPoint: 40,
    safetyStock: 20,
    dailyVelocity: 14.0,
    daysOfInventory: 8.2,
    abcClass: 'B',
    unitPrice: 220.00,
    weightKg: 0.5,
    dimensionsCm: '15 x 10 x 8',
    supplier: 'Sigma Aldrich BioTech',
    leadTimeDays: 3,
    expiryDate: '2026-10-15'
  },
  {
    sku: 'SKU-IND-004',
    name: 'Precision Stepper Motor 24V',
    category: 'Industrial & Robotics',
    zone: 'ZONE_C',
    bin: 'BIN_C1',
    stockQty: 140,
    allocatedQty: 32,
    availableQty: 108,
    reorderPoint: 50,
    safetyStock: 25,
    dailyVelocity: 16.5,
    daysOfInventory: 8.4,
    abcClass: 'B',
    unitPrice: 320.00,
    weightKg: 3.1,
    dimensionsCm: '22 x 18 x 16',
    supplier: 'Oriental Motor Corp',
    leadTimeDays: 5
  },
  {
    sku: 'SKU-IND-007',
    name: 'Pneumatic Gripper Actuator',
    category: 'Industrial & Robotics',
    zone: 'ZONE_C',
    bin: 'BIN_C4',
    stockQty: 62,
    allocatedQty: 8,
    availableQty: 54,
    reorderPoint: 20,
    safetyStock: 10,
    dailyVelocity: 4.8,
    daysOfInventory: 12.9,
    abcClass: 'C',
    unitPrice: 480.00,
    weightKg: 1.8,
    dimensionsCm: '20 x 12 x 10',
    supplier: 'SMC Corporation',
    leadTimeDays: 4
  },
  {
    sku: 'SKU-APP-002',
    name: 'Industrial Kevlar Safety Gloves',
    category: 'Apparel & Safety',
    zone: 'ZONE_B',
    bin: 'BIN_B2',
    stockQty: 380,
    allocatedQty: 100,
    availableQty: 280,
    reorderPoint: 150,
    safetyStock: 80,
    dailyVelocity: 35.0,
    daysOfInventory: 10.8,
    abcClass: 'B',
    unitPrice: 31.00,
    weightKg: 0.25,
    dimensionsCm: '28 x 15 x 5',
    supplier: 'Ansell Protective Supply',
    leadTimeDays: 3
  },
  {
    sku: 'SKU-APP-009',
    name: 'Thermal Insulation Packing Foam',
    category: 'Apparel & Safety',
    zone: 'ZONE_B',
    bin: 'BIN_B4',
    stockQty: 210,
    allocatedQty: 50,
    availableQty: 156,
    reorderPoint: 80,
    safetyStock: 40,
    dailyVelocity: 22.0,
    daysOfInventory: 9.5,
    abcClass: 'C',
    unitPrice: 24.00,
    weightKg: 0.15,
    dimensionsCm: '40 x 30 x 15',
    supplier: 'Sealed Air Materials',
    leadTimeDays: 2,
    quarantinedQty: 4
  }
];
