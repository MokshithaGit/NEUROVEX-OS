import React, { useState } from 'react';
import {
  TrendingUp,
  BarChart3,
  Calendar,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  RotateCcw,
  Zap
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface ForecastingPageProps {
  onNavigate: (route: string) => void;
}

export const ForecastingPage: React.FC<ForecastingPageProps> = ({ onNavigate }) => {
  const { products, receiveInboundPO, addNotification } = useWarehouse();
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('30D');
  const [selectedSku, setSelectedSku] = useState<string>('SKU-TECH-003');

  const activeProduct = products.find(p => p.sku === selectedSku) || products[0];

  const handleDraftPO = () => {
    sound.success();
    receiveInboundPO(activeProduct.sku, 30);
    addNotification({
      title: `AI Replenishment PO Created for ${activeProduct.sku}`,
      message: `Generated automated supplier purchase order for 30 units from ${activeProduct.supplier}. ETA: ${activeProduct.leadTimeDays} days.`,
      type: 'AI_RECOMMENDATION',
      priority: 'HIGH',
      sourceModule: 'INVENTORY'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Predictive Demand & Supply Chain Forecasting
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono border border-amber-500/30">
                PROPHET / LSTM MODEL
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Machine-learning stockout probability index, lead-time variance modeling, and dynamic safety stock calibration.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(['7D', '30D', '90D'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTimeframe(t);
                sound.click();
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                timeframe === t ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === '7D' ? '7-Day Trend' : t === '30D' ? '30-Day Outlook' : '90-Day Seasonality'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: SKU Picker + Forecast SVG Curve + Reorder Calculation */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive Forecast Projection Curve */}
        <div className="xl:col-span-2 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" />
                <span>Demand Velocity & Stock Depletion Forecast</span>
              </h2>
              <p className="text-xs text-slate-400">
                Displaying historical consumption vs AI predicted demand trajectory for {activeProduct.name}.
              </p>
            </div>

            {/* SKU Dropdown */}
            <select
              value={selectedSku}
              onChange={(e) => {
                setSelectedSku(e.target.value);
                sound.click();
              }}
              className="px-3 py-1.5 text-xs font-mono rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 focus:outline-none focus:border-cyan-500 font-bold"
            >
              {products.map((p) => (
                <option key={p.sku} value={p.sku}>
                  {p.sku} — {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* SVG Line Chart Simulator */}
          <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800/80">
            <svg viewBox="0 0 600 240" className="w-full h-auto select-none">
              {/* Chart Grid Lines */}
              <line x1="40" y1="40" x2="560" y2="40" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="40" y1="100" x2="560" y2="100" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="40" y1="160" x2="560" y2="160" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="40" y1="200" x2="560" y2="200" stroke="#334155" strokeWidth="1.5" />

              {/* Y Axis labels */}
              <text x="15" y="45" fill="#64748b" fontSize="9" fontFamily="monospace">100</text>
              <text x="15" y="105" fill="#64748b" fontSize="9" fontFamily="monospace">50</text>
              <text x="15" y="165" fill="#64748b" fontSize="9" fontFamily="monospace">25</text>
              <text x="15" y="205" fill="#64748b" fontSize="9" fontFamily="monospace">0</text>

              {/* Historical Line (Solid Cyan) */}
              <path
                d="M 40 80 Q 120 70 200 110 T 320 140"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="2.5"
              />

              {/* Forecast Line (Dashed Amber) */}
              <path
                d="M 320 140 Q 420 170 560 195"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="5 5"
              />

              {/* Safety Stock Threshold (Dotted Red) */}
              <line x1="40" y1="170" x2="560" y2="170" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="2 2" />
              <text x="460" y="165" fill="#ef4444" fontSize="9" fontFamily="monospace">SAFETY THRESHOLD</text>

              {/* Key data points */}
              <circle cx="320" cy="140" r="4" fill="#00f0ff" />
              <text x="310" y="130" fill="#00f0ff" fontSize="9" fontFamily="monospace" fontWeight="bold">TODAY</text>

              <circle cx="560" cy="195" r="4" fill="#f59e0b" />
              <text x="500" y="215" fill="#f59e0b" fontSize="9" fontFamily="monospace">+30 Days</text>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono pt-2">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Historical Velocity ({activeProduct.dailyVelocity} units/day)
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> AI Projected Surge
            </span>
            <span className="flex items-center gap-1.5 text-red-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span> Safety Stock ({activeProduct.safetyStock} units)
            </span>
          </div>
        </div>

        {/* Right 1 Col: Dynamic Reorder Engine */}
        <div className="space-y-6">
          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-bold text-white">Dynamic Reorder Engine</h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Target SKU:</span>
                <span className="font-mono font-bold text-cyan-400">{activeProduct.sku}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Days of Inventory (DOI):</span>
                <span className={`font-mono font-bold ${activeProduct.daysOfInventory < 3 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {activeProduct.daysOfInventory} Days
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Stockout Risk (72h):</span>
                <span className={`font-mono font-bold ${activeProduct.stockQty <= activeProduct.reorderPoint ? 'text-red-400' : 'text-emerald-400'}`}>
                  {activeProduct.stockQty <= activeProduct.reorderPoint ? '94.2% High Risk' : '4.1% Nominal'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Lead Time Variance:</span>
                <span className="text-slate-200">{activeProduct.leadTimeDays} ± 0.5 Days</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Optimal Batch Qty (EOQ):</span>
                <span className="font-mono text-emerald-400 font-bold">30 Units ($25,500)</span>
              </div>
            </div>

            <button
              onClick={handleDraftPO}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition hover:scale-105 active:scale-95"
            >
              <Truck className="w-4 h-4" />
              <span>Draft & Transmit Supplier PO (+30)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
