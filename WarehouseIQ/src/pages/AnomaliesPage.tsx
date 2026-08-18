import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Bot,
  Zap,
  DollarSign,
  Clock,
  Play,
  RotateCcw
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface AnomaliesPageProps {
  onNavigate: (route: string) => void;
}

export const AnomaliesPage: React.FC<AnomaliesPageProps> = ({ onNavigate }) => {
  const { anomalies, resolveAnomaly, triggerScenario } = useWarehouse();
  const [selectedAnomalyId, setSelectedAnomalyId] = useState<string>(anomalies[0]?.id || '');

  const activeAnomalies = anomalies.filter(a => a.status === 'ACTIVE');
  const resolvedAnomalies = anomalies.filter(a => a.status === 'RESOLVED');

  const currentAnomaly = anomalies.find(a => a.id === selectedAnomalyId) || anomalies[0];

  const handleResolve = (id: string) => {
    resolveAnomaly(id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400">
            <ShieldAlert className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Autonomous Exception & Self-Healing Engine
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 font-mono border border-red-500/30">
                CLOSED-LOOP XAI
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Autonomous conflict arbitration, split-shipments, quarantine transfers, and supplier RMA workflows.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => triggerScenario('vip_shortage')}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            Re-Inject VIP Scenario
          </button>
        </div>
      </div>

      {/* Main Grid: Anomaly List & Deep Resolution Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1 Col: Anomaly List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider font-mono">
            Active Discrepancies ({activeAnomalies.length})
          </h2>

          <div className="space-y-3">
            {activeAnomalies.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-slate-400 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="font-bold text-white text-sm">All Anomalies Resolved!</p>
                <p className="text-xs text-slate-500">Warehouse operations running at 100% autonomous efficiency.</p>
              </div>
            ) : (
              activeAnomalies.map((anom) => {
                const isSelected = anom.id === selectedAnomalyId;
                const isCritical = anom.severity === 'CRITICAL';
                return (
                  <div
                    key={anom.id}
                    onClick={() => {
                      setSelectedAnomalyId(anom.id);
                      sound.click();
                    }}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-2 ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-500 shadow-lg shadow-cyan-950/40'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                          isCritical ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {anom.severity}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{anom.detectedAt}</span>
                    </div>

                    <h3 className="text-xs font-bold text-white leading-snug">{anom.title}</h3>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{anom.description}</p>

                    <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-emerald-400">
                      <span>Benefit: {anom.proposedResolution.financialBenefit.split(' ')[0]}</span>
                      <span className="text-cyan-400 font-bold">{(anom.confidenceScore).toFixed(1)}% Conf</span>
                    </div>
                  </div>
                );
              })
            )}

            {/* Resolved Log */}
            {resolvedAnomalies.length > 0 && (
              <div className="pt-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                  Resolved History ({resolvedAnomalies.length})
                </h3>
                {resolvedAnomalies.map((ra) => (
                  <div key={ra.id} className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-xs flex items-center justify-between">
                    <span className="text-slate-400 font-medium truncate max-w-[180px]">{ra.title}</span>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Resolved
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 2 Cols: Deep Resolution & XAI Explanation */}
        {currentAnomaly && (
          <div className="lg:col-span-2 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6 shadow-2xl">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">{currentAnomaly.id}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-bold">
                    {currentAnomaly.severity} SEVERITY
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{currentAnomaly.title}</h2>
              </div>

              {currentAnomaly.status === 'ACTIVE' ? (
                <button
                  onClick={() => handleResolve(currentAnomaly.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition hover:scale-105 active:scale-95"
                >
                  <Zap className="w-4 h-4" />
                  <span>Execute Autonomous Auto-Heal</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold font-mono">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>AUTONOMOUSLY RESOLVED</span>
                </div>
              )}
            </div>

            {/* Description & Impact Metrics */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Operational Incident Summary:</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                {currentAnomaly.description}
              </p>
            </div>

            {/* AI Root Cause Analysis (RCA) */}
            <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
                <Bot className="w-4 h-4 text-purple-400" />
                <span>AI Root Cause Diagnostics (Confidence: {(currentAnomaly.confidenceScore).toFixed(1)}%)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentAnomaly.aiRootCause}
              </p>
            </div>

            {/* Proposed Autonomous Resolution Plan */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                  Explainable AI (XAI) Resolution Blueprint:
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-800/40">
                  💰 {currentAnomaly.proposedResolution.financialBenefit}
                </span>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  {currentAnomaly.proposedResolution.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentAnomaly.proposedResolution.description}
                </p>

                {/* Steps Timeline */}
                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                    Automated Execution Steps ({currentAnomaly.proposedResolution.timeToExecuteSec}s Latency):
                  </span>
                  <div className="space-y-1.5">
                    {currentAnomaly.proposedResolution.steps.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-cyan-500/30">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
