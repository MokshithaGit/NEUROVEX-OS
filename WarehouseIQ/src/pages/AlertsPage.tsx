import React, { useState } from 'react';
import {
  BellRing,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  CheckCheck,
  Trash2,
  Filter,
  ArrowRight,
  ShieldAlert,
  Bot,
  Clock,
  Radio
} from 'lucide-react';
import { useWarehouse } from '../context/WarehouseContext';
import { sound } from '../services/soundSynthesizer';

interface AlertsPageProps {
  onNavigate: (route: string) => void;
}

export const AlertsPage: React.FC<AlertsPageProps> = ({ onNavigate }) => {
  const { notifications, markNotificationRead, clearAllNotifications, triggerScenario } = useWarehouse();
  const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'AI_RECOMMENDATION' | 'UNREAD'>('ALL');

  const filtered = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    if (filter === 'CRITICAL') return n.type === 'CRITICAL' || n.priority === 'CRITICAL';
    if (filter === 'AI_RECOMMENDATION') return n.type === 'AI_RECOMMENDATION';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.type === 'CRITICAL' || n.priority === 'CRITICAL').length;
  const aiCount = notifications.filter(n => n.type === 'AI_RECOMMENDATION').length;

  const handleActionClick = (alert: any) => {
    sound.click();
    markNotificationRead(alert.id);
    if (alert.actionRoute) {
      onNavigate(alert.actionRoute);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
            <BellRing className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              Decision & Alert Intelligence Center
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                LIVE SSE
              </span>
            </h1>
            <p className="text-sm text-slate-400">
              Autonomous real-time event feed with explainable AI resolutions & audible haptic feedback.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              notifications.forEach(n => markNotificationRead(n.id));
              sound.success();
            }}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
          >
            <CheckCheck className="w-4 h-4 text-emerald-400" />
            Mark All Read
          </button>
          <button
            onClick={clearAllNotifications}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/40 transition"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
            Clear Feed
          </button>
        </div>
      </div>

      {/* Metric Cards Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div 
          onClick={() => setFilter('ALL')}
          className={`cursor-pointer p-4 rounded-xl border transition-all ${filter === 'ALL' ? 'bg-cyan-950/40 border-cyan-500/50 shadow-lg shadow-cyan-950/50' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Feed</span>
            <Radio className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-2">{notifications.length}</div>
        </div>

        <div 
          onClick={() => setFilter('CRITICAL')}
          className={`cursor-pointer p-4 rounded-xl border transition-all ${filter === 'CRITICAL' ? 'bg-red-950/40 border-red-500/50 shadow-lg shadow-red-950/50' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">Critical Alerts</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-red-400 mt-2">{criticalCount}</div>
        </div>

        <div 
          onClick={() => setFilter('AI_RECOMMENDATION')}
          className={`cursor-pointer p-4 rounded-xl border transition-all ${filter === 'AI_RECOMMENDATION' ? 'bg-purple-950/40 border-purple-500/50 shadow-lg shadow-purple-950/50' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">AI Recommendations</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300 mt-2">{aiCount}</div>
        </div>

        <div 
          onClick={() => setFilter('UNREAD')}
          className={`cursor-pointer p-4 rounded-xl border transition-all ${filter === 'UNREAD' ? 'bg-amber-950/40 border-amber-500/50 shadow-lg shadow-amber-950/50' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Unread</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400 mt-2">{unreadCount}</div>
        </div>
      </div>

      {/* Simulator Quick Injection Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-900/60 rounded-xl border border-slate-800/80">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>Simulate Operational Edge-Case:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => triggerScenario('vip_shortage')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 transition"
          >
            ⚡ VIP Stock Shortage
          </button>
          <button
            onClick={() => triggerScenario('cv_defect')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition"
          >
            📷 CV Damaged Box Defect
          </button>
          <button
            onClick={() => triggerScenario('cold_chain')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 transition"
          >
            ❄️ FEFO Expiry Rebalance
          </button>
        </div>
      </div>

      {/* Filter Tabs & Notification List */}
      <div className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="flex items-center gap-2 p-4 border-b border-slate-800 bg-slate-950/40">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase mr-2">Filter View:</span>
          {(['ALL', 'CRITICAL', 'AI_RECOMMENDATION', 'UNREAD'] as const).map((tabKey) => (
            <button
              key={tabKey}
              onClick={() => {
                setFilter(tabKey);
                sound.click();
              }}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition ${
                filter === tabKey
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {tabKey.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="divide-y divide-slate-800/80">
          {filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <CheckCircle2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="font-medium text-slate-400">No alerts match the selected filter</p>
              <p className="text-xs text-slate-600 mt-1">All warehouse operations nominal.</p>
            </div>
          ) : (
            filtered.map((alert) => {
              const isCritical = alert.type === 'CRITICAL' || alert.priority === 'CRITICAL';
              const isAi = alert.type === 'AI_RECOMMENDATION';

              return (
                <div
                  key={alert.id}
                  className={`p-5 transition-all flex flex-col md:flex-row md:items-start justify-between gap-4 ${
                    !alert.read ? 'bg-slate-900/90 border-l-4 border-l-cyan-500' : 'bg-slate-900/40 hover:bg-slate-900/70 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-0.5">
                      {isCritical ? (
                        <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400">
                          <ShieldAlert className="w-5 h-5" />
                        </div>
                      ) : isAi ? (
                        <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300">
                          <Sparkles className="w-5 h-5" />
                        </div>
                      ) : (
                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-white tracking-wide">
                          {alert.title}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md font-semibold ${
                            isCritical
                              ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                              : isAi
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}
                        >
                          {alert.type}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-800">
                          {alert.sourceModule}
                        </span>
                        {!alert.read && (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                        )}
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                        {alert.message}
                      </p>

                      <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-1 font-mono">
                        <span>🕒 {alert.timestamp}</span>
                        <span>ID: {alert.id}</span>
                        {alert.metadata?.penaltySaved && (
                          <span className="text-emerald-400 font-semibold">
                            💰 Saved ${alert.metadata.penaltySaved}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                    {!alert.read && (
                      <button
                        onClick={() => markNotificationRead(alert.id)}
                        className="px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition"
                      >
                        Dismiss
                      </button>
                    )}
                    {alert.actionRoute && (
                      <button
                        onClick={() => handleActionClick(alert)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 transition"
                      >
                        {alert.actionLabel || 'Inspect'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
