export interface OrderItem {
  sku: string;
  name: string;
  quantity: string | number;
  allocatedBin: string;
  picked: boolean;
  unitPrice: number;
}

export interface Order {
  id: string;
  customer: string;
  customerTier: 'VIP' | 'ENTERPRISE' | 'STANDARD';
  destination: string;
  carrier: 'FedEx Priority' | 'DHL Express' | 'BlueDart Air' | 'UPS Ground';
  status: 'CREATED' | 'ALLOCATED' | 'PICKING' | 'PICKED' | 'PACKING' | 'QC_PASSED' | 'DISPATCHED' | 'DELIVERED';
  priorityScore: number; // 0 - 100 calculated by SLA engine
  slaDeadline: string;
  slaMinutesRemaining: number;
  totalValue: number;
  items: OrderItem[];
  pickPathLengthMeters: number;
  estimatedPickTimeMin: number;
  boxSizeRecommendation: 'Small Eco-Mailer' | 'Medium Corrugated' | 'Large Heavy-Duty' | 'Pallet Box';
  dispatchedAt?: string;
  trackingNumber?: string;
  preemptionApplied?: boolean;
}

export const initialOrders: Order[] = [
  {
    id: 'ORD-9901',
    customer: 'Tesla Gigafactory 1',
    customerTier: 'VIP',
    destination: 'Austin, TX (Bay 4)',
    carrier: 'FedEx Priority',
    status: 'PICKING',
    priorityScore: 99.4,
    slaDeadline: '13:00 (45 mins remaining)',
    slaMinutesRemaining: 45,
    totalValue: 14250.00,
    items: [
      { sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', quantity: 10, allocatedBin: 'BIN_A2', picked: true, unitPrice: 850.00 },
      { sku: 'SKU-TECH-001', name: 'Industrial LiDAR Transceiver', quantity: 4, allocatedBin: 'BIN_A4', picked: false, unitPrice: 1425.00 }
    ],
    pickPathLengthMeters: 142.5,
    estimatedPickTimeMin: 4.2,
    boxSizeRecommendation: 'Medium Corrugated',
    trackingNumber: 'FX-9901-4482',
    preemptionApplied: true
  },
  {
    id: 'ORD-9892',
    customer: 'Apex Robotics Labs',
    customerTier: 'ENTERPRISE',
    destination: 'San Jose, CA',
    carrier: 'DHL Express',
    status: 'PACKING',
    priorityScore: 88.0,
    slaDeadline: '14:30 (135 mins remaining)',
    slaMinutesRemaining: 135,
    totalValue: 8640.00,
    items: [
      { sku: 'SKU-IND-004', name: 'Precision Stepper Motor 24V', quantity: 12, allocatedBin: 'BIN_C1', picked: true, unitPrice: 320.00 },
      { sku: 'SKU-TECH-002', name: 'Embedded AI Compute Module', quantity: 6, allocatedBin: 'BIN_A1', picked: true, unitPrice: 800.00 }
    ],
    pickPathLengthMeters: 210.0,
    estimatedPickTimeMin: 6.8,
    boxSizeRecommendation: 'Large Heavy-Duty',
    trackingNumber: 'DHL-8821-9014'
  },
  {
    id: 'ORD-9884',
    customer: 'Nova Logistics Distribution',
    customerTier: 'STANDARD',
    destination: 'Chicago, IL',
    carrier: 'UPS Ground',
    status: 'ALLOCATED',
    priorityScore: 42.5,
    slaDeadline: 'Tomorrow 10:00 (22 hrs)',
    slaMinutesRemaining: 1320,
    totalValue: 2450.00,
    items: [
      { sku: 'SKU-APP-009', name: 'Thermal Insulation Packing Foam', quantity: 50, allocatedBin: 'BIN_B4', picked: false, unitPrice: 24.00 },
      { sku: 'SKU-TECH-003', name: '4K Ultra-HD Vision Sensor', quantity: 3, allocatedBin: 'BACKORDER_PO101', picked: false, unitPrice: 850.00 }
    ],
    pickPathLengthMeters: 185.0,
    estimatedPickTimeMin: 5.5,
    boxSizeRecommendation: 'Large Heavy-Duty'
  },
  {
    id: 'ORD-9877',
    customer: 'BioLife Cold Solutions',
    customerTier: 'VIP',
    destination: 'Boston, MA',
    carrier: 'FedEx Priority',
    status: 'QC_PASSED',
    priorityScore: 96.2,
    slaDeadline: '13:45 (90 mins remaining)',
    slaMinutesRemaining: 90,
    totalValue: 19800.00,
    items: [
      { sku: 'SKU-COLD-001', name: 'Cryogenic Sample Containers', quantity: 20, allocatedBin: 'BIN_D1', picked: true, unitPrice: 990.00 }
    ],
    pickPathLengthMeters: 95.0,
    estimatedPickTimeMin: 2.9,
    boxSizeRecommendation: 'Medium Corrugated',
    trackingNumber: 'FX-8812-7631'
  },
  {
    id: 'ORD-9860',
    customer: 'Starlight Retail Goods',
    customerTier: 'STANDARD',
    destination: 'Atlanta, GA',
    carrier: 'BlueDart Air',
    status: 'DISPATCHED',
    priorityScore: 61.0,
    slaDeadline: '16:00 (Today)',
    slaMinutesRemaining: 240,
    totalValue: 3100.00,
    items: [
      { sku: 'SKU-APP-002', name: 'Industrial Kevlar Safety Gloves', quantity: 100, allocatedBin: 'BIN_B2', picked: true, unitPrice: 31.00 }
    ],
    pickPathLengthMeters: 130.0,
    estimatedPickTimeMin: 3.8,
    boxSizeRecommendation: 'Small Eco-Mailer',
    trackingNumber: 'BD-3310-9942',
    dispatchedAt: '2026-08-18 11:24'
  }
];
