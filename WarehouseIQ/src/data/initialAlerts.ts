export interface AlertNotification {
  id: string;
  title: string;
  message: string;
  type: 'CRITICAL' | 'WARNING' | 'AI_RECOMMENDATION' | 'INFO';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: string;
  read: boolean;
  actionRoute?: string;
  actionLabel?: string;
  sourceModule: 'DIGITAL_TWIN' | 'COMPUTER_VISION' | 'ANOMALY_ENGINE' | 'INVENTORY' | 'DISPATCH';
  metadata?: Record<string, any>;
}

export const initialAlerts: AlertNotification[] = [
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
    metadata: { orderId: 'ORD-9901', sku: 'SKU-TECH-003', penaltySaved: 1800 }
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
    sourceModule: 'COMPUTER_VISION',
    metadata: { binId: 'B-04', sku: 'SKU-APP-009', defectType: 'Crushed Packaging' }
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
    sourceModule: 'INVENTORY',
    metadata: { sku: 'SKU-COLD-001', recommendedQty: 40 }
  },
  {
    id: 'ALT-2026-004',
    title: 'AGV-03 Bravo Low Battery Intercept',
    message: 'Battery level reached 18%. Autonomous reroute to Dock Charging Station Pad #2 initiated. Active pick wave reassigned to AGV-01 Alpha.',
    type: 'WARNING',
    priority: 'MEDIUM',
    timestamp: '28 mins ago',
    read: true,
    actionRoute: 'digital-twin',
    actionLabel: 'View Floor Plan',
    sourceModule: 'DIGITAL_TWIN',
    metadata: { agvId: 'AGV-03', battery: 18 }
  },
  {
    id: 'ALT-2026-005',
    title: 'AI Pick-Path TSP Optimization Applied',
    message: 'Wave #W-440 batch routing reordered 14 pick waypoints via Dijkstra-TSP, reducing travel distance by 312 meters (34% time saved).',
    type: 'AI_RECOMMENDATION',
    priority: 'LOW',
    timestamp: '42 mins ago',
    read: true,
    actionRoute: 'digital-twin',
    actionLabel: 'Inspect Path Routing',
    sourceModule: 'DIGITAL_TWIN'
  },
  {
    id: 'ALT-2026-006',
    title: 'Loading Dock 02 PPE Compliance Alert',
    message: 'Camera #04 detected 1 worker entering active forklift zone without high-visibility safety vest. Visual and audio warning broadcast.',
    type: 'WARNING',
    priority: 'HIGH',
    timestamp: '1 hour ago',
    read: true,
    actionRoute: 'computer-vision',
    actionLabel: 'Review Safety Feed',
    sourceModule: 'COMPUTER_VISION'
  }
];
