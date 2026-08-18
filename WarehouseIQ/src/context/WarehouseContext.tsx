import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialAlerts, AlertNotification } from '../data/initialAlerts';
import { initialEquipment, EquipmentItem } from '../data/initialEquipment';
import { initialOrders, Order } from '../data/initialOrders';
import { initialProducts, ProductItem } from '../data/initialProducts';
import { initialRacks, RackBin } from '../data/initialRacks';
import { initialUsers, WarehouseUser } from '../data/initialUsers';
import { visionSamples, VisionFeedSample } from '../data/visionSamples';
import { sound } from '../services/soundSynthesizer';

export interface AnomalyItem {
  id: string;
  type: 'STOCK_SHORTAGE_CONFLICT' | 'DAMAGED_ITEM_IN_WAVE' | 'COLD_CHAIN_TEMP_SPIKE' | 'AGV_OBSTRUCTION';
  title: string;
  description: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  detectedAt: string;
  status: 'ACTIVE' | 'RESOLVING' | 'RESOLVED';
  confidenceScore: number;
  affectedOrders: string[];
  affectedSkus: string[];
  affectedBins: string[];
  aiRootCause: string;
  proposedResolution: {
    title: string;
    description: string;
    financialBenefit: string;
    timeToExecuteSec: number;
    steps: string[];
  };
}

const initialAnomaliesList: AnomalyItem[] = [
  {
    id: 'ANOM-2026-001',
    type: 'STOCK_SHORTAGE_CONFLICT',
    title: 'Urgent VIP Order Stock Preemption Conflict',
    description: 'VIP Order #ORD-9901 (Tesla) requires 10x 4K Cameras (SKU-TECH-003). Bin A-02 only has 7 units physically present. Standard Order #ORD-9884 is currently queued for 3 units.',
    severity: 'CRITICAL',
    detectedAt: '3 mins ago',
    status: 'ACTIVE',
    confidenceScore: 99.4,
    affectedOrders: ['ORD-9901', 'ORD-9884'],
    affectedSkus: ['SKU-TECH-003'],
    affectedBins: ['BIN_A2'],
    aiRootCause: 'Concurrent allocation race condition combined with delayed inbound PO-2026-101.',
    proposedResolution: {
      title: 'Autonomous Split-Shipment & PO Synchronization',
      description: 'Preempt 100% of 7 available units for VIP Order #ORD-9901 immediately via FedEx Priority Air. Auto-bind remaining 3 units to incoming PO-2026-101 (Dock arrival 08:00 tomorrow). Place Standard Ground Order #ORD-9884 on 24h backorder schedule with zero customer SLA penalty.',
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
    affectedOrders: ['ORD-9884'],
    affectedSkus: ['SKU-APP-009'],
    affectedBins: ['BIN_B4'],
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
  },
  {
    id: 'ANOM-2026-003',
    type: 'COLD_CHAIN_TEMP_SPIKE',
    title: 'Cold Chain Perishable FEFO Expiry Warning',
    description: 'Zone D Cryo Bin D1 holds 36 units of SKU-COLD-001 with 42 days to expiry. Standard FIFO order allocation would leave 16 units past shelf-life threshold.',
    severity: 'MEDIUM',
    detectedAt: '20 mins ago',
    status: 'ACTIVE',
    confidenceScore: 95.8,
    affectedOrders: ['ORD-9877'],
    affectedSkus: ['SKU-COLD-001'],
    affectedBins: ['BIN_D1'],
    aiRootCause: 'FIFO queue mismatch against lot expiry dates.',
    proposedResolution: {
      title: 'Autonomous FEFO Dynamic Rebalancing',
      description: 'Elevate expiring Lot #CR-2026-89 in pick allocation algorithm for urgent BioLife VIP order #ORD-9877. Rebalance older stock first.',
      financialBenefit: '$2,700 Inventory Write-Off Prevented',
      timeToExecuteSec: 0.5,
      steps: [
        'Switch Zone D allocation mode to FEFO (First Expired, First Out)',
        'Allocate 20x Lot #CR-2026-89 to Order #ORD-9877',
        'Update ERP lot tracking records'
      ]
    }
  }
];

interface WarehouseContextType {
  notifications: AlertNotification[];
  equipment: EquipmentItem[];
  orders: Order[];
  products: ProductItem[];
  racks: RackBin[];
  users: WarehouseUser[];
  visionFeeds: VisionFeedSample[];
  activeCameraId: string;
  anomalies: AnomalyItem[];
  simulationRunning: boolean;
  simSpeed: number;
  soundEnabled: boolean;
  activeTab: string;

  setActiveTab: (tab: string) => void;
  setActiveCameraId: (id: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  addNotification: (notification: Omit<AlertNotification, 'id' | 'timestamp' | 'read'>) => void;
  resolveAnomaly: (id: string) => void;
  triggerScenario: (scenarioType: string) => void;
  dispatchAGV: (agvId: string, binId: string) => void;
  updateStock: (sku: string, deltaQty: number) => void;
  toggleSimulation: () => void;
  setSimSpeed: (speed: number) => void;
  toggleSound: () => void;
  receiveInboundPO: (sku: string, qty: number) => void;
}

const WarehouseContext = createContext<WarehouseContextType | undefined>(undefined);

export const WarehouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<AlertNotification[]>(initialAlerts);
  const [equipment, setEquipment] = useState<EquipmentItem[]>(initialEquipment);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<ProductItem[]>(initialProducts);
  const [racks, setRacks] = useState<RackBin[]>(initialRacks);
  const [users] = useState<WarehouseUser[]>(initialUsers);
  const [visionFeeds, setVisionFeeds] = useState<VisionFeedSample[]>(visionSamples);
  const [activeCameraId, setActiveCameraId] = useState<string>('CAM-01-DOCK');
  const [anomalies, setAnomalies] = useState<AnomalyItem[]>(initialAnomaliesList);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('landing');

  // Toggle sound
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.setEnabled(next);
    if (next) sound.click();
  };

  // Toggle simulation
  const toggleSimulation = () => {
    setSimulationRunning(prev => !prev);
    sound.click();
  };

  // Mark notification read
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    sound.click();
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
    sound.click();
  };

  // Add new notification
  const addNotification = useCallback((data: Omit<AlertNotification, 'id' | 'timestamp' | 'read'>) => {
    const newAlert: AlertNotification = {
      ...data,
      id: `ALT-${Date.now()}`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newAlert, ...prev]);

    if (data.type === 'CRITICAL') {
      sound.alertCritical();
    } else if (data.type === 'AI_RECOMMENDATION') {
      sound.aiRecommend();
    } else {
      sound.alertWarning();
    }
  }, []);

  // Dispatch AGV to Bin
  const dispatchAGV = (agvId: string, binId: string) => {
    const targetBin = racks.find(r => r.binId === binId);
    if (!targetBin) return;

    setEquipment(prev => prev.map(eq => {
      if (eq.id === agvId) {
        return {
          ...eq,
          status: 'ACTIVE_PICKING',
          targetX: targetBin.x + 40,
          targetY: targetBin.y + 30,
          assignedRoute: ['STAGING', binId, 'PACKING_01']
        };
      }
      return eq;
    }));

    sound.scannerBeep();
    addNotification({
      title: `${agvId} Dispatched to ${binId}`,
      message: `Autonomous AGV routing optimal shortest path to ${targetBin.primarySkuName}. Estimated travel: 18 seconds.`,
      type: 'INFO',
      priority: 'LOW',
      sourceModule: 'DIGITAL_TWIN'
    });
  };

  // Resolve Anomaly
  const resolveAnomaly = (id: string) => {
    const anomaly = anomalies.find(a => a.id === id);
    if (!anomaly) return;

    sound.success();

    // Execute state resolution according to anomaly type
    if (anomaly.type === 'STOCK_SHORTAGE_CONFLICT') {
      // Preempt stock for VIP order
      setOrders(prev => prev.map(o => {
        if (o.id === 'ORD-9901') {
          return {
            ...o,
            status: 'QC_PASSED',
            preemptionApplied: true,
            trackingNumber: 'FX-9901-4482-EXP'
          };
        }
        return o;
      }));
    } else if (anomaly.type === 'DAMAGED_ITEM_IN_WAVE') {
      // Quarantine damaged bin
      setRacks(prev => prev.map(r => r.binId === 'BIN_B4' ? { ...r, status: 'OPTIMAL' } : r));
      setProducts(prev => prev.map(p => p.sku === 'SKU-APP-009' ? { ...p, quarantinedQty: 4 } : p));
    }

    setAnomalies(prev => prev.map(a => a.id === id ? { ...a, status: 'RESOLVED' } : a));

    addNotification({
      title: `Autonomous Resolution Executed: ${anomaly.title}`,
      message: `AI Engine executed: "${anomaly.proposedResolution.title}". Result: ${anomaly.proposedResolution.financialBenefit}.`,
      type: 'AI_RECOMMENDATION',
      priority: 'HIGH',
      sourceModule: 'ANOMALY_ENGINE'
    });
  };

  // Trigger Scenario
  const triggerScenario = (scenarioType: string) => {
    sound.scannerBeep();
    if (scenarioType === 'vip_shortage') {
      setAnomalies(prev => prev.map(a => a.id === 'ANOM-2026-001' ? { ...a, status: 'ACTIVE' } : a));
      addNotification({
        title: 'Scenario Injected: Urgent Stock Conflict',
        message: 'VIP Order #ORD-9901 requested 10 units of 4K Vision Sensors. Available: 7.',
        type: 'CRITICAL',
        priority: 'CRITICAL',
        sourceModule: 'ANOMALY_ENGINE'
      });
    } else if (scenarioType === 'cv_defect') {
      setActiveCameraId('CAM-02-AISLE-B');
      setAnomalies(prev => prev.map(a => a.id === 'ANOM-2026-002' ? { ...a, status: 'ACTIVE' } : a));
      addNotification({
        title: 'Scenario Injected: Crushed Box at Aisle B-04',
        message: 'Camera #02 flagged 98.4% carton damage. Autonomous quarantine required.',
        type: 'CRITICAL',
        priority: 'CRITICAL',
        sourceModule: 'COMPUTER_VISION'
      });
    } else if (scenarioType === 'cold_chain') {
      setAnomalies(prev => prev.map(a => a.id === 'ANOM-2026-003' ? { ...a, status: 'ACTIVE' } : a));
      addNotification({
        title: 'Scenario Injected: Cold Chain FEFO Rebalance',
        message: 'FEFO dynamic rebalance triggered to protect $2,700 life-science assets.',
        type: 'AI_RECOMMENDATION',
        priority: 'HIGH',
        sourceModule: 'INVENTORY'
      });
    }
  };

  // Update Stock
  const updateStock = (sku: string, deltaQty: number) => {
    setProducts(prev => prev.map(p => {
      if (p.sku === sku) {
        const nextStock = Math.max(0, p.stockQty + deltaQty);
        const nextAvail = Math.max(0, nextStock - p.allocatedQty);
        return {
          ...p,
          stockQty: nextStock,
          availableQty: nextAvail,
          daysOfInventory: +(nextStock / (p.dailyVelocity || 1)).toFixed(1)
        };
      }
      return p;
    }));
  };

  // Inbound PO Restock
  const receiveInboundPO = (sku: string, qty: number) => {
    sound.success();
    updateStock(sku, qty);
    addNotification({
      title: `Inbound Dock Receipt: ${qty} units of ${sku}`,
      message: `Dock auto-ingestion completed. Cross-dock backorder queue automatically fulfilled!`,
      type: 'INFO',
      priority: 'MEDIUM',
      sourceModule: 'INVENTORY'
    });
  };

  // Live Simulation Clock Tick
  useEffect(() => {
    if (!simulationRunning) return;

    const interval = setInterval(() => {
      // 1. Move AGVs towards target coordinates
      setEquipment(prev => prev.map(eq => {
        if (eq.status === 'ACTIVE_PICKING' || eq.status === 'TRANSIT') {
          const targetX = eq.targetX ?? eq.x;
          const targetY = eq.targetY ?? eq.y;
          const dx = targetX - eq.x;
          const dy = targetY - eq.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 3) {
            const step = (eq.speedMps * 4 * simSpeed);
            const moveX = (dx / dist) * Math.min(dist, step);
            const moveY = (dy / dist) * Math.min(dist, step);
            return {
              ...eq,
              x: Math.round(eq.x + moveX),
              y: Math.round(eq.y + moveY),
              battery: Math.max(5, +(eq.battery - 0.01 * simSpeed).toFixed(1))
            };
          } else {
            // Reached destination, pick random next rack coordinate for dynamic realism
            const randomRack = racks[Math.floor(Math.random() * racks.length)];
            return {
              ...eq,
              targetX: randomRack.x + 30,
              targetY: randomRack.y + 20
            };
          }
        } else if (eq.status === 'CHARGING') {
          return {
            ...eq,
            battery: Math.min(100, +(eq.battery + 0.1 * simSpeed).toFixed(1))
          };
        }
        return eq;
      }));

      // 2. Decrement remaining SLA minutes on active orders
      setOrders(prev => prev.map(ord => {
        if (ord.status === 'PICKING' || ord.status === 'PACKING' || ord.status === 'ALLOCATED') {
          const newMin = Math.max(1, ord.slaMinutesRemaining - 0.1 * simSpeed);
          return {
            ...ord,
            slaMinutesRemaining: Math.round(newMin)
          };
        }
        return ord;
      }));

    }, 500);

    return () => clearInterval(interval);
  }, [simulationRunning, simSpeed, racks]);

  return (
    <WarehouseContext.Provider
      value={{
        notifications,
        equipment,
        orders,
        products,
        racks,
        users,
        visionFeeds,
        activeCameraId,
        anomalies,
        simulationRunning,
        simSpeed,
        soundEnabled,
        activeTab,
        setActiveTab,
        setActiveCameraId,
        markNotificationRead,
        clearAllNotifications,
        addNotification,
        resolveAnomaly,
        triggerScenario,
        dispatchAGV,
        updateStock,
        toggleSimulation,
        setSimSpeed,
        toggleSound,
        receiveInboundPO
      }}
    >
      {children}
    </WarehouseContext.Provider>
  );
};

export const useWarehouse = (): WarehouseContextType => {
  const context = useContext(WarehouseContext);
  if (!context) {
    throw new Error('useWarehouse must be used within a WarehouseProvider');
  }
  return context;
};
