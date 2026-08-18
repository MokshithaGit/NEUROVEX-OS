import React from 'react';
import {
  Boxes,
  Cpu,
  Eye,
  ShieldCheck,
  TrendingUp,
  Activity,
  ArrowRight,
  Sparkles,
  Zap,
  Layers,
  Compass,
  CheckCircle,
  Truck,
  Volume2
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface LandingPageProps {
  onNavigate: (route: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { equipment, orders, anomalies, notifications } = useWarehouse();

  const handleLaunch = (target: string = 'dashboard') => {
    sound.scannerBeep();
    onNavigate(target);
  };

  return (
    <div className="space-y-12 py-4">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 sm:p-14 shadow-2xl">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Autonomous Smart Fulfillment & Digital Twin Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Next-Gen Autonomous <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
              Warehouse Intelligence
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-light leading-relaxed max-w-2xl">
            Real-time 2D/3D Digital Twin, sub-second edge AI pick-path routing, automated anomaly self-healing, and computer vision quality inspection.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => handleLaunch('dashboard')}
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95"
            >
              <span>Launch Mission Control</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleLaunch('digital-twin')}
              className="flex items-center gap-2 px-6 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold border border-slate-700 transition hover:border-slate-500"
            >
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>Explore Live Digital Twin</span>
            </button>
          </div>

          {/* Live System Stats Pill Bar */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2.5 text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span><strong className="text-white">{equipment.length} AGVs & Units</strong> Active</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              <span><strong className="text-white">99.4%</strong> SLA Adherence</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400">
              <Eye className="w-4 h-4 text-purple-400" />
              <span><strong className="text-white">4 CV Streams</strong> Realtime</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-400">
              <Zap className="w-4 h-4 text-amber-400" />
              <span><strong className="text-white">0.02s</strong> Route Latency</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <div>
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Complete Autonomous Warehouse Operations Suite
          </h2>
          <p className="text-sm text-slate-400">
            Powered by modern decision trees, real-time spatial pathfinding, and computer vision neural detectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Digital Twin */}
          <div
            onClick={() => handleLaunch('digital-twin')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-xl hover:shadow-cyan-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
              2D/3D Live Digital Twin Floor
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time AGV robotics movement, rack capacity heatmaps, TSP multi-stop pick routes, and waypoint dispatch simulator.
            </p>
            <div className="flex items-center text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>View Warehouse Floor</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 2: Computer Vision */}
          <div
            onClick={() => handleLaunch('computer-vision')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all shadow-xl hover:shadow-purple-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 transition">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">
              AI Computer Vision & Defect Scanner
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Live multi-camera inspection feeds, crushed carton detection, barcode decoding, dimensioning, and OSHA PPE compliance.
            </p>
            <div className="flex items-center text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition">
              <span>Inspect Camera Feeds</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 3: Anomaly Self-Healing */}
          <div
            onClick={() => handleLaunch('anomalies')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-red-500/50 transition-all shadow-xl hover:shadow-red-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 group-hover:scale-110 transition">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-red-300 transition">
              Anomaly Engine & Auto-Heal
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Autonomous resolution for stockout conflicts, damaged items reroute, VIP preemption, and FEFO perishable rebalancing.
            </p>
            <div className="flex items-center text-xs font-semibold text-red-400 group-hover:translate-x-1 transition">
              <span>Resolve Active Anomalies</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 4: Inventory & Bins */}
          <div
            onClick={() => handleLaunch('inventory')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all shadow-xl hover:shadow-emerald-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition">
              <Boxes className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
              Smart Inventory & 4-Zone Matrix
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              ABC Velocity analysis, Days of Inventory (DOI) countdown, Cold Chain (-80°C Cryo), and 1-click Inbound PO restock.
            </p>
            <div className="flex items-center text-xs font-semibold text-emerald-400 group-hover:translate-x-1 transition">
              <span>Manage Stock & Bins</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 5: Demand Forecasting */}
          <div
            onClick={() => handleLaunch('forecasting')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all shadow-xl hover:shadow-amber-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-110 transition">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
              Predictive Demand & Reorder AI
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Predictive lead-time modeling, stockout probability scoring, dynamic safety stock, and automated supplier PO drafting.
            </p>
            <div className="flex items-center text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition">
              <span>View Forecast Models</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 6: Alerts & Haptic Audio */}
          <div
            onClick={() => handleLaunch('alerts')}
            className="group cursor-pointer p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-xl hover:shadow-cyan-500/10 space-y-4"
          >
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition">
              <Volume2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
              Alert Engine & Web Audio Synthesizer
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time SSE event pipeline with integrated Web Audio procedural haptic sounds for critical alarms, barcode beeps, and AI chimes.
            </p>
            <div className="flex items-center text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition">
              <span>Open Alert Center</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
