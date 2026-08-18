/**
 * WarehouseIQ Operations Analytics & Bottleneck Radar
 */

const AnalyticsView = {
  logs: [],

  async init() {
    await this.loadLogs();
    this.renderBottlenecks();
  },

  async loadLogs() {
    try {
      this.logs = await API.getActivityLogs(15);
      this.renderLogsFeed();
    } catch (err) {
      console.error('Failed to load activity logs:', err);
    }
  },

  renderBottlenecks() {
    const container = document.getElementById('bottleneck-radar-container');
    if (!container) return;

    const stages = [
      { name: 'Order Allocation & Preemption', delay: '0.8s', status: 'Optimal', color: 'var(--accent-emerald)', load: '22%' },
      { name: 'Aisle Travel & Picking Path', delay: '3.4m', status: 'Nominal', color: 'var(--accent-emerald)', load: '45%' },
      { name: 'Packing & Volumetric Weigh Check', delay: '1.2m', status: 'Nominal', color: 'var(--accent-emerald)', load: '38%' },
      { name: 'Carrier Dock Staging & Manifest', delay: '4.1m', status: 'Moderate Load', color: 'var(--accent-amber)', load: '68%' }
    ];

    container.innerHTML = stages.map(s => `
      <div style="background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-size: 13.5px; font-weight: 600;">${s.name}</span>
          <span class="badge" style="background: hsla(220, 20%, 30%, 0.3); color: ${s.color}; border: 1px solid ${s.color};">${s.status}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--text-muted);">
          <span>Avg Latency: <strong>${s.delay}</strong></span>
          <span>Station Utilization: <strong>${s.load}</strong></span>
        </div>
      </div>
    `).join('');
  },

  renderLogsFeed() {
    const container = document.getElementById('activity-logs-container');
    if (!container) return;

    if (this.logs.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 20px;">No recent activity logged.</div>`;
      return;
    }

    container.innerHTML = this.logs.map(log => {
      let icon = 'ℹ️';
      let badgeClass = 'badge-standard';

      if (log.level === 'ai_decision') {
        icon = '🧠';
        badgeClass = 'badge-vip';
      } else if (log.level === 'warning') {
        icon = '⚠️';
        badgeClass = 'badge-status-packing';
      } else if (log.level === 'success') {
        icon = '✅';
        badgeClass = 'badge-status-qc_passed';
      }

      return `
        <div style="display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid hsla(220, 15%, 20%, 0.6); font-size: 13px;">
          <span style="font-size: 16px;">${icon}</span>
          <div style="flex: 1;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-weight: 600;">${log.title}</span>
              <span style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted);">${log.timestamp.split(' ')[1] || log.timestamp}</span>
            </div>
            <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${log.details}</div>
          </div>
        </div>
      `;
    }).join('');
  }
};
