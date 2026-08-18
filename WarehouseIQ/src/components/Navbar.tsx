import React from 'react';
import {
  Boxes,
  Compass,
  Eye,
  ShieldAlert,
  TrendingUp,
  BellRing,
  LayoutDashboard,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Home
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface NavbarProps {
  activeTab: string;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onNavigate }) => {
  const { notifications, anomalies, soundEnabled, toggleSound, simulationRunning, toggleSimulation } = useWarehouse();

  const unreadAlertsCount = notifications.filter(n => !n.read).length;
  const activeAnomaliesCount = anomalies.filter(a => a.status === 'ACTIVE').length;

  const navItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'digital-twin', label: 'Digital Twin', icon: Compass },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'computer-vision', label: 'AI Vision', icon: Eye },
    { id: 'anomalies', label: 'Anomalies', icon: ShieldAlert, badge: activeAnomaliesCount > 0 ? activeAnomaliesCount : undefined, badgeColor: 'bg-red-500' },
    { id: 'forecasting', label: 'Forecasting', icon: TrendingUp },
    { id: 'alerts', label: 'Alerts', icon: BellRing, badge: unreadAlertsCount > 0 ? unreadAlertsCount : undefined, badgeColor: 'bg-cyan-500' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div
          onClick={() => {
            sound.click();
            onNavigate('landing');
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Boxes className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white text-lg tracking-tight font-sans">
                WAREX<span className="text-cyan-400">.AI</span>
              </span>
              <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                v2.4 PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">Autonomous Warehouse OS</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sound.click();
                  onNavigate(item.id);
                }}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/40 shadow-md shadow-cyan-950'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : ''}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[9px] font-mono font-extrabold px-1.5 py-0.2 rounded-full text-slate-950 ${item.badgeColor} animate-pulse`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Toggles */}
        <div className="flex items-center gap-2">
          {/* Sound Synthesizer Mute Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? 'Web Audio Synthesizer: On' : 'Sound: Off'}
            className={`p-2.5 rounded-xl border transition ${
              soundEnabled
                ? 'bg-slate-900 border-cyan-500/40 text-cyan-400 hover:bg-slate-800'
                : 'bg-slate-900 border-slate-800 text-slate-600 hover:text-slate-400'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Quick Simulation Pause Toggle */}
          <button
            onClick={toggleSimulation}
            title="Toggle Continuous Simulation Loop"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 transition"
          >
            {simulationRunning ? <Pause className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4 text-amber-400" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex lg:hidden overflow-x-auto gap-1 pt-3 pb-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                sound.click();
                onNavigate(item.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                isActive ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
