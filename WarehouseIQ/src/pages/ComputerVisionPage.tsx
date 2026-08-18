import React, { useState } from 'react';
import {
  Eye,
  Camera,
  Scan,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Maximize2,
  Activity,
  Layers
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface ComputerVisionPageProps {
  onNavigate: (route: string) => void;
}

export const ComputerVisionPage: React.FC<ComputerVisionPageProps> = ({ onNavigate }) => {
  const { visionFeeds, activeCameraId, setActiveCameraId, resolveAnomaly, addNotification } = useWarehouse();
  const [analyzing, setAnalyzing] = useState(false);

  const activeFeed = visionFeeds.find((f) => f.cameraId === activeCameraId) || visionFeeds[0];

  const handleCaptureFrame = () => {
    sound.scannerBeep();
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      sound.aiRecommend();
      addNotification({
        title: `AI Vision Analysis Completed on ${activeFeed.cameraName}`,
        message: `Processed 4K frame at ${activeFeed.fps} FPS. Detected ${activeFeed.detections.length} objects with 99.1% mean average precision (mAP).`,
        type: activeFeed.status === 'WARNING_TRIGGERED' ? 'CRITICAL' : 'INFO',
        priority: activeFeed.status === 'WARNING_TRIGGERED' ? 'HIGH' : 'LOW',
        sourceModule: 'COMPUTER_VISION'
      });
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-400">
            <Eye className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Edge Computer Vision & AI Defect Scanner
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">
                YOLOv10 / OCR NEURAL STREAM
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              High-speed barcode OCR decoding, carton crush detection, pallet volumetric dimensioning, and OSHA safety monitor.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCaptureFrame}
            disabled={analyzing}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-purple-500 hover:bg-purple-400 text-white shadow-lg shadow-purple-500/25 transition active:scale-95 disabled:opacity-50"
          >
            <Scan className={`w-4 h-4 ${analyzing ? 'animate-spin' : ''}`} />
            <span>{analyzing ? 'Processing Neural Frame...' : 'Capture & Analyze Frame'}</span>
          </button>
        </div>
      </div>

      {/* Camera Feed Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visionFeeds.map((feed) => {
          const isSelected = feed.cameraId === activeCameraId;
          const isWarning = feed.status === 'WARNING_TRIGGERED';
          return (
            <button
              key={feed.cameraId}
              onClick={() => {
                setActiveCameraId(feed.cameraId);
                sound.click();
              }}
              className={`p-3.5 rounded-xl text-left border transition-all ${
                isSelected
                  ? 'bg-purple-950/40 border-purple-500/60 shadow-lg shadow-purple-950/50'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono font-bold text-white flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-purple-400" />
                  {feed.cameraId}
                </span>
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isWarning ? 'bg-red-500/20 text-red-300 animate-pulse' : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {feed.status === 'WARNING_TRIGGERED' ? 'DEFECT DETECTED' : 'ONLINE'}
                </span>
              </div>
              <div className="text-xs text-slate-300 font-medium truncate">{feed.cameraName}</div>
              <div className="text-[10px] text-slate-500 font-mono mt-1">{feed.fps} FPS • {feed.resolution}</div>
            </button>
          );
        })}
      </div>

      {/* Camera Live Stream & Bounding Boxes Canvas */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left 2 Cols: Video Stream Simulator */}
        <div className="xl:col-span-2 bg-slate-950 rounded-2xl border border-slate-800 p-4 shadow-2xl relative space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
              <span className="font-mono font-bold text-white uppercase">{activeFeed.cameraName}</span>
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              LATENCY: 0.02s • FPS: {activeFeed.fps} • STREAM: RTSP/H.265
            </div>
          </div>

          {/* Interactive Bounding Box Visualizer Container */}
          <div className="relative aspect-video w-full rounded-xl bg-slate-900 overflow-hidden border border-slate-800 flex items-center justify-center select-none">
            {/* Visual Grid Backdrop simulating camera sensor */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle at center, #8b5cf6 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}
            ></div>

            {/* Target Reticle Crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
              <div className="w-24 h-24 border border-purple-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              </div>
            </div>

            {/* Render Simulated AI Bounding Boxes */}
            {activeFeed.detections.map((det, idx) => {
              const isDefect = det.type === 'DEFECT' || det.type === 'PPE_VIOLATION';
              const isBarcode = det.type === 'BARCODE';

              const boxColor = isDefect ? '#ef4444' : isBarcode ? '#00f0ff' : '#10b981';

              return (
                <div
                  key={idx}
                  className="absolute border-2 transition-all group"
                  style={{
                    left: `${det.bbox[0]}%`,
                    top: `${det.bbox[1]}%`,
                    width: `${det.bbox[2]}%`,
                    height: `${det.bbox[3]}%`,
                    borderColor: boxColor,
                    backgroundColor: `${boxColor}15`
                  }}
                >
                  {/* Bounding box label tag */}
                  <div
                    className="absolute -top-6 left-0 text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow whitespace-nowrap flex items-center gap-1.5"
                    style={{ backgroundColor: boxColor, color: '#020617' }}
                  >
                    <span>{det.label}</span>
                    <span>{(det.confidence * 100).toFixed(1)}%</span>
                  </div>

                  {/* Corner accents */}
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: boxColor }}></div>
                  <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2" style={{ borderColor: boxColor }}></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2" style={{ borderColor: boxColor }}></div>
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2" style={{ borderColor: boxColor }}></div>
                </div>
              );
            })}

            {/* Bottom HUD overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono bg-slate-950/80 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-800">
              <span className="text-slate-300">SENSOR: SONY STARVIS II 4K</span>
              <span className="text-cyan-400">OBJECTS TRACKED: {activeFeed.detections.length}</span>
              <span className="text-purple-300">CONFIDENCE: >95.0%</span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: AI Analysis & Autonomous Action */}
        <div className="space-y-6">
          {/* AI Synthesis Card */}
          <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-bold text-white">Neural Classification Insights</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {activeFeed.aiAnalysisSummary}
            </p>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Detected Elements:</span>
              <div className="space-y-2">
                {activeFeed.detections.map((det, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between font-mono">
                      <span className="font-bold text-white">{det.label}</span>
                      <span className="text-emerald-400 font-semibold">{(det.confidence * 100).toFixed(1)}% mAP</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{det.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {activeFeed.autoActionRecommended && (
              <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/40 space-y-2">
                <div className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span>Autonomous Action Recommended</span>
                </div>
                <p className="text-[11px] text-slate-300">{activeFeed.autoActionRecommended}</p>
                <button
                  onClick={() => {
                    resolveAnomaly('ANOM-2026-002');
                    onNavigate('anomalies');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-red-500 hover:bg-red-400 text-slate-950 font-bold text-xs shadow-md shadow-red-500/20 transition"
                >
                  <span>Execute Quarantine & RMA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
