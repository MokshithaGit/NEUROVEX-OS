import React, { useState } from 'react';
import {
  Compass,
  Layers,
  Bot,
  Play,
  Pause,
  FastForward,
  Info,
  Send,
  Thermometer,
  BatteryCharging,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface DigitalTwinPageProps {
  onNavigate: (route: string) => void;
}

export const DigitalTwinPage: React.FC<DigitalTwinPageProps> = ({ onNavigate }) => {
  const {
    equipment,
    racks,
    simulationRunning,
    simSpeed,
    toggleSimulation,
    setSimSpeed,
    dispatchAGV
  } = useWarehouse();

  const [selectedBin, setSelectedBin] = useState<any>(racks[0]);
  const [selectedEquipment, setSelectedEquipment] = useState<any>(equipment[0]);
  const [viewMode, setViewMode] = useState<'STANDARD' | 'HEATMAP' | 'VELOCITY'>('STANDARD');

  const handleBinClick = (bin: any) => {
    sound.click();
    setSelectedBin(bin);
  };

  const handleEquipmentClick = (eq: any) => {
    sound.click();
    setSelectedEquipment(eq);
  };

  const handleDispatchSelected = () => {
    if (selectedEquipment && selectedBin) {
      dispatchAGV(selectedEquipment.id, selectedBin.binId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Simulation Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <Compass className="w-7 h-7 animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              2D/3D Live Digital Twin Floor Map
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">
                REAL-TIME TELEMETRY
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Interactive warehouse spatial simulation with Dijkstra-TSP routing, 4 thermal zones, and live AGV robotics.
            </p>
          </div>
        </div>

        {/* View Modes & Speed Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            {(['STANDARD', 'HEATMAP', 'VELOCITY'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setViewMode(mode);
                  sound.click();
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                  viewMode === mode
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode === 'STANDARD' ? 'Floor Plan' : mode === 'HEATMAP' ? 'Capacity Heatmap' : 'ABC Velocity'}
              </button>
            ))}
          </div>

          {/* Speed Toggle */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[1, 2, 5].map((speed) => (
              <button
                key={speed}
                onClick={() => {
                  setSimSpeed(speed);
                  sound.click();
                }}
                className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition ${
                  simSpeed === speed ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          {/* Play/Pause */}
          <button
            onClick={toggleSimulation}
            className={`p-2.5 rounded-xl border transition ${
              simulationRunning
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
            }`}
          >
            {simulationRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Floor Canvas & Inspector Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left 3 Cols: SVG Interactive Floor Canvas */}
        <div className="xl:col-span-3 bg-slate-950 rounded-2xl border border-slate-800 p-4 shadow-2xl relative overflow-hidden">
          {/* Canvas Floor Legend */}
          <div className="absolute top-6 left-6 z-10 flex flex-wrap items-center gap-2 text-[11px] font-mono bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 shadow-md">
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Zone A (Tech)
            </span>
            <span className="flex items-center gap-1 text-emerald-400 ml-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Zone B (Apparel)
            </span>
            <span className="flex items-center gap-1 text-amber-400 ml-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Zone C (Industrial)
            </span>
            <span className="flex items-center gap-1 text-indigo-400 ml-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span> Zone D (Cold Cryo)
            </span>
          </div>

          {/* SVG Map */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 800 520"
              className="w-full h-auto min-w-[700px] select-none"
              style={{ background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)' }}
            >
              {/* Floor Grid Lines */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.75" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Zone Background Overlays */}
              <rect x="60" y="80" width="240" height="180" rx="12" fill="#06b6d4" fillOpacity="0.04" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" />
              <text x="70" y="96" fill="#06b6d4" fontSize="10" fontFamily="monospace" fontWeight="bold">ZONE A: ELECTRONICS & TECH (21°C)</text>

              <rect x="320" y="80" width="240" height="180" rx="12" fill="#10b981" fillOpacity="0.04" stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" />
              <text x="330" y="96" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold">ZONE B: APPAREL & PACKAGING (23°C)</text>

              <rect x="60" y="270" width="240" height="180" rx="12" fill="#f59e0b" fillOpacity="0.04" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 4" />
              <text x="70" y="286" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">ZONE C: INDUSTRIAL & MOTORS (22°C)</text>

              <rect x="320" y="270" width="240" height="180" rx="12" fill="#818cf8" fillOpacity="0.04" stroke="#818cf8" strokeWidth="1" strokeDasharray="4 4" />
              <text x="330" y="286" fill="#818cf8" fontSize="10" fontFamily="monospace" fontWeight="bold">ZONE D: COLD CHAIN & CRYO (-80°C to 4°C)</text>

              {/* Staging & Packing Bays */}
              <rect x="580" y="80" width="180" height="140" rx="10" fill="#3b82f6" fillOpacity="0.06" stroke="#3b82f6" strokeWidth="1" />
              <text x="590" y="100" fill="#60a5fa" fontSize="11" fontFamily="monospace" fontWeight="bold">PACKING & QC STATION</text>
              <rect x="600" y="120" width="60" height="35" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
              <text x="612" y="142" fill="#93c5fd" fontSize="9" fontFamily="monospace">QC BAY 1</text>
              <rect x="680" y="120" width="60" height="35" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
              <text x="692" y="142" fill="#93c5fd" fontSize="9" fontFamily="monospace">QC BAY 2</text>

              {/* Charging Bay */}
              <rect x="60" y="460" width="240" height="50" rx="8" fill="#10b981" fillOpacity="0.06" stroke="#10b981" strokeWidth="1" />
              <text x="70" y="480" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">⚡ AGV FAST-CHARGING DOCK PADS (1-4)</text>

              {/* Quarantine Bay */}
              <rect x="580" y="240" width="180" height="90" rx="10" fill="#ef4444" fillOpacity="0.08" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5 5" />
              <text x="590" y="260" fill="#f87171" fontSize="11" fontFamily="monospace" fontWeight="bold">⚠️ BIN_Q1 QUARANTINE BAY</text>
              <text x="590" y="280" fill="#fca5a5" fontSize="9" fontFamily="sans-serif">Damaged / Defect Lock Area</text>

              {/* Dispatch Logistics Bays */}
              <rect x="580" y="350" width="180" height="150" rx="10" fill="#8b5cf6" fillOpacity="0.06" stroke="#8b5cf6" strokeWidth="1" />
              <text x="590" y="370" fill="#c084fc" fontSize="11" fontFamily="monospace" fontWeight="bold">🚚 DISPATCH DOCKS (BAYS 1-4)</text>
              <rect x="595" y="390" width="35" height="30" rx="4" fill="#1e293b" stroke="#8b5cf6" /><text x="600" y="410" fill="#d8b4fe" fontSize="8">FedEx</text>
              <rect x="638" y="390" width="35" height="30" rx="4" fill="#1e293b" stroke="#8b5cf6" /><text x="645" y="410" fill="#d8b4fe" fontSize="8">DHL</text>
              <rect x="681" y="390" width="35" height="30" rx="4" fill="#1e293b" stroke="#8b5cf6" /><text x="685" y="410" fill="#d8b4fe" fontSize="8">BlueDart</text>
              <rect x="724" y="390" width="35" height="30" rx="4" fill="#1e293b" stroke="#8b5cf6" /><text x="730" y="410" fill="#d8b4fe" fontSize="8">UPS</text>

              {/* Racks & Bins */}
              {racks.map((bin) => {
                const isSelected = selectedBin?.binId === bin.binId;
                const isDefect = bin.status === 'DEFECT_FLAGGED';

                let fillColor = '#1e293b';
                let strokeColor = '#334155';

                if (viewMode === 'HEATMAP') {
                  if (bin.fillPercentage > 80) fillColor = '#7f1d1d'; // high capacity red
                  else if (bin.fillPercentage > 50) fillColor = '#78350f'; // medium amber
                  else fillColor = '#064e3b'; // low green
                  strokeColor = '#f59e0b';
                } else if (viewMode === 'VELOCITY') {
                  if (bin.zone === 'ZONE_A' || bin.binId === 'BIN_A2') fillColor = '#581c87';
                  else fillColor = '#1e293b';
                }

                if (isDefect) {
                  strokeColor = '#ef4444';
                }
                if (isSelected) {
                  strokeColor = '#00f0ff';
                }

                return (
                  <g
                    key={bin.binId}
                    onClick={() => handleBinClick(bin)}
                    className="cursor-pointer transition hover:opacity-80"
                  >
                    <rect
                      x={bin.x}
                      y={bin.y}
                      width={bin.width}
                      height={bin.height}
                      rx="8"
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? '2.5' : isDefect ? '2' : '1'}
                    />
                    <text
                      x={bin.x + 8}
                      y={bin.y + 18}
                      fill={isSelected ? '#00f0ff' : '#f8fafc'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {bin.binId}
                    </text>
                    <text
                      x={bin.x + 8}
                      y={bin.y + 32}
                      fill="#94a3b8"
                      fontSize="8"
                      fontFamily="sans-serif"
                    >
                      {bin.primarySku}
                    </text>
                    {/* Fill bar inside rack */}
                    <rect
                      x={bin.x + 8}
                      y={bin.y + 44}
                      width={bin.width - 16}
                      height="4"
                      rx="2"
                      fill="#334155"
                    />
                    <rect
                      x={bin.x + 8}
                      y={bin.y + 44}
                      width={((bin.width - 16) * bin.fillPercentage) / 100}
                      height="4"
                      rx="2"
                      fill={bin.fillPercentage > 80 ? '#10b981' : '#f59e0b'}
                    />
                  </g>
                );
              })}

              {/* Moving AGV Robots & Equipment */}
              {equipment.map((eq) => {
                const isSelected = selectedEquipment?.id === eq.id;
                return (
                  <g
                    key={eq.id}
                    onClick={() => handleEquipmentClick(eq)}
                    className="cursor-pointer"
                  >
                    {/* Active Route Guideline */}
                    {eq.targetX && (
                      <line
                        x1={eq.x}
                        y1={eq.y}
                        x2={eq.targetX}
                        y2={eq.targetY}
                        stroke="#00f0ff"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        strokeOpacity="0.6"
                      />
                    )}

                    {/* Robot Body */}
                    <circle
                      cx={eq.x}
                      cy={eq.y}
                      r="16"
                      fill={isSelected ? '#00f0ff' : '#1e1b4b'}
                      stroke={eq.type === 'FORKLIFT' ? '#f59e0b' : '#38bdf8'}
                      strokeWidth="2"
                    />
                    <circle
                      cx={eq.x}
                      cy={eq.y}
                      r="6"
                      fill={eq.battery < 25 ? '#ef4444' : '#10b981'}
                      className="animate-pulse"
                    />
                    <text
                      x={eq.x}
                      y={eq.y + 26}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {eq.id.replace('EQ-', '')}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right 1 Col: Spatial Inspector & Dispatch Controller */}
        <div className="space-y-6">
          {/* Bin Inspector Card */}
          {selectedBin && (
            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Layers className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{selectedBin.binId} Inspector</h3>
                    <p className="text-[11px] text-slate-400">{selectedBin.zoneLabel}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                  {selectedBin.temperature}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Primary SKU:</span>
                  <span className="font-mono font-semibold text-white">{selectedBin.primarySku}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Description:</span>
                  <span className="text-slate-200 text-right text-[11px] max-w-[140px]">{selectedBin.primarySkuName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Stock Capacity:</span>
                  <span className="font-semibold text-emerald-400">
                    {selectedBin.currentUnits} / {selectedBin.capacityMax} units ({selectedBin.fillPercentage}%)
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Rack Status:</span>
                  <span className={`font-mono uppercase font-bold text-[10px] ${selectedBin.status === 'DEFECT_FLAGGED' ? 'text-red-400' : 'text-emerald-400'}`}>
                    {selectedBin.status}
                  </span>
                </div>
              </div>

              <button
                onClick={handleDispatchSelected}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch {selectedEquipment?.id || 'AGV'} Here</span>
              </button>
            </div>
          )}

          {/* Equipment Inspector Card */}
          {selectedEquipment && (
            <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Bot className="w-4 h-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{selectedEquipment.name}</h3>
                    <p className="text-[11px] text-slate-400">ID: {selectedEquipment.id}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {selectedEquipment.battery}%
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Operating Status:</span>
                  <span className="font-mono text-cyan-400 font-semibold">{selectedEquipment.status}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Payload:</span>
                  <span className="text-slate-200">{selectedEquipment.payloadWeightKg} kg / {selectedEquipment.maxPayloadKg} kg</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-400">Travel Today:</span>
                  <span className="text-slate-200">{selectedEquipment.totalDistanceTodayKm} km</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Hardware Health:</span>
                  <span className="text-emerald-400 font-bold">{selectedEquipment.healthPercent}% Optimal</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
