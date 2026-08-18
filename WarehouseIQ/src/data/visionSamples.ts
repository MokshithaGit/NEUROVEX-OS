export interface VisionDetection {
  label: string;
  confidence: number;
  bbox: [number, number, number, number]; // [xPercent, yPercent, widthPercent, heightPercent]
  type: 'OK' | 'DEFECT' | 'BARCODE' | 'PPE_VIOLATION' | 'SAFETY_HAZARD';
  detail: string;
}

export interface VisionFeedSample {
  id: string;
  cameraId: string;
  cameraName: string;
  zone: string;
  fps: number;
  resolution: string;
  status: 'ONLINE_ACTIVE' | 'WARNING_TRIGGERED' | 'CALIBRATING';
  detections: VisionDetection[];
  aiAnalysisSummary: string;
  autoActionRecommended?: string;
  timestamp: string;
}

export const visionSamples: VisionFeedSample[] = [
  {
    id: 'CAM-FEED-01',
    cameraId: 'CAM-01-DOCK',
    cameraName: 'Inbound Dock 01 (Dimensioner & Ingestion)',
    zone: 'Receiving Dock A',
    fps: 30,
    resolution: '3840x2160 (4K HDR)',
    status: 'ONLINE_ACTIVE',
    detections: [
      { label: 'Barcode GS1-128', confidence: 0.998, bbox: [22, 35, 18, 12], type: 'BARCODE', detail: 'Payload SKU-TECH-002 • Batch #BT-902' },
      { label: 'Pallet Carton 42kg', confidence: 0.975, bbox: [18, 25, 45, 50], type: 'OK', detail: 'Volumetric Dimensions: 60x40x45cm verified' },
      { label: 'Forklift Safety Clearance', confidence: 0.962, bbox: [68, 20, 26, 65], type: 'OK', detail: 'Distance 3.8m (Compliant with OSHA standard)' }
    ],
    aiAnalysisSummary: 'Inbound ingestion verified without discrepancy. Barcode decoded to Jetson Orin modules. Dimensional weight matches bill of lading.',
    autoActionRecommended: 'Auto-approve ingestion to Inbound Buffer Lane 2',
    timestamp: 'Live (0.04s latency)'
  },
  {
    id: 'CAM-FEED-02',
    cameraId: 'CAM-02-AISLE-B',
    cameraName: 'Aisle B-04 Overhead Inspection (High Velocity)',
    zone: 'Zone B Apparel & Packaging',
    fps: 60,
    resolution: '2560x1440 (2K 60FPS)',
    status: 'WARNING_TRIGGERED',
    detections: [
      { label: 'Carton Deformation / Crush', confidence: 0.984, bbox: [32, 38, 24, 28], type: 'DEFECT', detail: 'Severe corner compression (Impact force > 350N)' },
      { label: 'SKU-APP-009 Tag', confidence: 0.991, bbox: [38, 48, 12, 8], type: 'BARCODE', detail: 'Item #009 at Shelf Level 4' },
      { label: 'Bin Structural Integrity', confidence: 0.945, bbox: [25, 15, 50, 70], type: 'OK', detail: 'Rack frame nominal, deflection 0.0mm' }
    ],
    aiAnalysisSummary: 'Package crush detected on Bin B-04. High likelihood of product compromise during manual handling.',
    autoActionRecommended: 'Autonomous Quarantine Trigger: Move 4 units to BIN_Q1 and generate RMA #RMA-2026-44',
    timestamp: 'Live (0.02s latency)'
  },
  {
    id: 'CAM-FEED-03',
    cameraId: 'CAM-03-CONVEYOR',
    cameraName: 'Conveyor Line 1 QC Scanner & Sorter',
    zone: 'Packing Station 01',
    fps: 120,
    resolution: '1920x1080 (High Speed)',
    status: 'ONLINE_ACTIVE',
    detections: [
      { label: 'Order #ORD-9901 Tote', confidence: 0.999, bbox: [30, 25, 40, 48], type: 'OK', detail: 'Weight 42.5kg verified against theoretical BOM' },
      { label: 'Tamper Seal Intact', confidence: 0.988, bbox: [42, 30, 16, 10], type: 'OK', detail: 'Holographic security tape verified' },
      { label: 'FedEx Air Waybill Barcode', confidence: 0.997, bbox: [44, 45, 15, 14], type: 'BARCODE', detail: 'Route: Austin TX Hub 4' }
    ],
    aiAnalysisSummary: 'Conveyor sorting belt moving at 2.2 m/s. All 14 items inside tote verified via weight/volume visual cross-check.',
    autoActionRecommended: 'Direct tote to High-Speed Diverter Arm #3 (FedEx Air Dock)',
    timestamp: 'Live (0.01s latency)'
  },
  {
    id: 'CAM-FEED-04',
    cameraId: 'CAM-04-SAFETY-DOCK',
    cameraName: 'Loading Bay 04 Safety & PPE Monitor',
    zone: 'Dispatch Bay 4',
    fps: 30,
    resolution: '1920x1080',
    status: 'ONLINE_ACTIVE',
    detections: [
      { label: 'Safety Hardhat Detected', confidence: 0.992, bbox: [42, 18, 12, 12], type: 'OK', detail: 'Operator #DM-04 verified' },
      { label: 'Hi-Vis Vest Detected', confidence: 0.985, bbox: [40, 28, 16, 24], type: 'OK', detail: 'Class 3 Reflective Wear compliant' },
      { label: 'Dock Edge Proximity Zone', confidence: 0.970, bbox: [15, 70, 70, 25], type: 'OK', detail: 'Interlock barrier closed. Dock lock engaged.' }
    ],
    aiAnalysisSummary: 'Zero PPE infractions in Dispatch Bay 4. AGV safe clearance zone maintained at > 2.5 meters.',
    timestamp: 'Live (0.03s latency)'
  }
];
