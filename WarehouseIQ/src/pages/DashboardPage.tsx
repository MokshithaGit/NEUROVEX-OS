import React from 'react';
import {
  Boxes,
  Truck,
  AlertTriangle,
  Bot,
  TrendingUp,
  Activity,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Compass,
  Eye,
  Zap,
  Sparkles,
  Play,
  RotateCcw
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface DashboardPageProps {
  onNavigate: (route: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const {
    equipment,
    orders,
    products,
    anomalies,
    notifications,
    triggerScenario,
    resolveAnomaly,
    simulationRunning,
    toggleSimulation
  } = useWarehouse();

  const activeAnomaliesCount = anomalies.filter(a => a.status === 'ACTIVE').length;
  const activeOrdersCount = orders.filter(o => o.status !== 'DISPATCHED' && o.status !== 'DELIVERED').length;
  const criticalAlertsCount = notifications.filter(n => n.type === 'CRITICAL' && !n.read).length;

  const totalInventoryValue = products.reduce((acc, p) => acc + (p.stockQty * p.unitPrice), 0);

  return (
    <div className="space-y-6">
      {/* Top Banner with Quick Simulation Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
              Autonomous Operations Engine Online
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Warehouse Executive Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time digital twin telemetry, multi-order SLA scoring, and autonomous edge-case resolution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={toggleSimulation}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg ${
              simulationRunning
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
            }`}
          >
            <Play className={`w-3.5 h-3.5 ${simulationRunning ? 'animate-pulse' : ''}`} />
            <span>{simulationRunning ? 'Simulation Live' : 'Simulation Paused'}</span>
          </button>

          <button
            onClick={() => onNavigate('digital-twin')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition"
          >
            <Compass className="w-4 h-4" />
            <span>Open Digital Twin</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Orders</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Boxes className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">{activeOrdersCount}</div>
          <div className="flex items-center text-xs text-emerald-400 font-medium">
            <span>99.4% On-Time SLA Adherence</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AGV Fleet Status</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {equipment.filter(e => e.status === 'ACTIVE_PICKING').length} / {equipment.length}
          </div>
          <div className="flex items-center text-xs text-purple-300 font-medium">
            <span>Avg Battery: 78.4% • 1.6 m/s Velocity</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Anomalies</span>
            <div className={`p-2 rounded-lg ${activeAnomaliesCount > 0 ? 'bg-red-500/10 text-red-400 animate-pulse' : 'bg-emerald-500/10 text-emerald-400'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-3xl font-extrabold tracking-tight ${activeAnomaliesCount > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {activeAnomaliesCount}
          </div>
          <div className="flex items-center text-xs text-slate-400">
            <span>{criticalAlertsCount} Unread Critical Signals</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Stock Value</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            ${(totalInventoryValue / 1000).toFixed(1)}k
          </div>
          <div className="flex items-center text-xs text-emerald-400 font-medium">
            <span>9 SKU Lines in 4 Thermal Zones</span>
          </div>
        </div>
      </div>

      {/* Edge-Case Scenario Sandbox Bar */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Interactive Operational Disruption Sandbox</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">1-Click Autonomous Decision Demonstration</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <button
            onClick={() => triggerScenario('vip_shortage')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-red-500/30 hover:border-red-500 text-left transition group"
          >
            <div>
              <div className="text-xs font-bold text-red-300 group-hover:text-red-200">
                1. VIP Stock Shortage
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Preempt stock & avoid $1,800 SLA penalty
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition shrink-0 ml-2" />
          </button>

          <button
            onClick={() => triggerScenario('cv_defect')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-amber-500/30 hover:border-amber-500 text-left transition group"
          >
            <div>
              <div className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                2. Damaged Item in Wave
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Quarantine to BIN_Q1 & reroute AGV
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition shrink-0 ml-2" />
          </button>

          <button
            onClick={() => triggerScenario('cold_chain')}
            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-purple-500/30 hover:border-purple-500 text-left transition group"
          >
            <div>
              <div className="text-xs font-bold text-purple-300 group-hover:text-purple-200">
                3. FEFO Perishable Rebalance
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Prevent $2,700 life-science write-off
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition shrink-0 ml-2" />
          </button>
        </div>
      </div>

      {/* Main Grid: Orders Pipeline + Active Equipment Fleet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Orders Pipeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Boxes className="w-5 h-5 text-cyan-400" />
              <span>Real-Time Order Fulfillment Queue</span>
            </h2>
            <button
              onClick={() => onNavigate('anomalies')}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>View Anomaly Engine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 divide-y divide-slate-800 overflow-hidden shadow-xl">
            {orders.map((order) => {
              const isVip = order.customerTier === 'VIP';
              return (
                <div key={order.id} className="p-4 sm:p-5 hover:bg-slate-900/90 transition space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-white">{order.id}</span>
                      <span className="text-xs text-slate-300 font-medium">{order.customer}</span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                          isVip
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                            : order.customerTier === 'ENTERPRISE'
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        {order.customerTier}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                        Score: {order.priorityScore}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-400">
                    <div>
                      <span className="text-slate-500">Destination:</span>{' '}
                      <strong className="text-slate-300">{order.destination}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Carrier:</span>{' '}
                      <strong className="text-slate-300">{order.carrier}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">SLA:</span>{' '}
                      <strong className="text-amber-400">{order.slaMinutesRemaining}m left</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Carton:</span>{' '}
                      <strong className="text-cyan-400">{order.boxSizeRecommendation}</strong>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="bg-slate-950/60 p-2.5 rounded-xl flex flex-wrap gap-2 text-xs">
                    {order.items.map((item, idx) => (
                      <span key={idx} className="px-2 py-1 rounded bg-slate-900 text-slate-300 font-mono flex items-center gap-1.5 border border-slate-800">
                        <span className="text-cyan-400 font-bold">{item.quantity}x</span>
                        <span>{item.name}</span>
                        <span className="text-slate-500">({item.allocatedBin})</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Robotics Fleet & Live Alerts Summary */}
        <div className="space-y-6">
          {/* Equipment Fleet */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-400" />
                <span>AGV Fleet Telemetry</span>
              </h2>
              <button
                onClick={() => onNavigate('digital-twin')}
                className="text-xs font-semibold text-purple-400 hover:text-purple-300"
              >
                Track on 2D Map
              </button>
            </div>

            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-4 space-y-3 shadow-xl">
              {equipment.slice(0, 4).map((eq) => (
                <div key={eq.id} className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{eq.name}</span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {eq.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Battery: <strong className="text-white">{eq.battery}%</strong></span>
                    <span>Zone: <strong className="text-cyan-400">{eq.currentZone}</strong></span>
                    <span>Speed: <strong className="text-emerald-400">{eq.speedMps} m/s</strong></span>
                  </div>

                  {/* Battery Bar */}
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        eq.battery > 50 ? 'bg-emerald-500' : eq.battery > 20 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${eq.battery}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Alert Stream */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>Recent Alerts</span>
              </h2>
              <button
                onClick={() => onNavigate('alerts')}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300"
              >
                View All ({notifications.length})
              </button>
            </div>

            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 divide-y divide-slate-800 overflow-hidden shadow-xl">
              {notifications.slice(0, 3).map((n) => (
                <div key={n.id} className="p-3.5 space-y-1 hover:bg-slate-900">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{n.title}</span>
                    <span className="text-[10px] font-mono text-slate-500">{n.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
