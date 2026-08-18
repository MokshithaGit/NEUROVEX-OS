/**
 * WarehouseIQ Main Application Orchestrator
 */

const App = {
  currentTab: 'dashboard-tab',
  eventSource: null,

  async init() {
    console.log('Initializing WarehouseIQ Operating System...');
    this.bindNavigation();
    this.bindGlobalActions();
    this.setupLiveEventStream();

    // Initial data load
    await this.refreshDashboardStats();
    await WarehouseMap.init();
    await DecisionView.init();
    await OrdersView.init();
    await PickerView.init();
    await PackingView.init();
    await ExceptionsView.init();
    await InventoryView.init();
    await DispatchView.init();
    await AnalyticsView.init();

    // Periodic stats refresh
    setInterval(() => this.refreshDashboardStats(), 10000);
  },

  bindNavigation() {
    const navButtons = document.querySelectorAll('.nav-tab-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        this.navigateToTab(targetTab);
      });
    });
  },

  navigateToTab(tabId) {
    this.currentTab = tabId;

    // Update nav button active states
    document.querySelectorAll('.nav-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
    });

    // Update tab pane visibility
    document.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === tabId);
    });

    // Trigger tab-specific refresh
    if (tabId === 'map-tab') WarehouseMap.render();
    if (tabId === 'orders-tab') OrdersView.loadOrders();
    if (tabId === 'picker-tab') PickerView.loadTasks();
    if (tabId === 'packing-tab') PackingView.loadPackingOrders();
    if (tabId === 'exceptions-tab') ExceptionsView.loadExceptions();
    if (tabId === 'inventory-tab') InventoryView.loadInventoryData();
    if (tabId === 'dispatch-tab') DispatchView.loadDispatchData();
  },

  bindGlobalActions() {
    const chaosBtn = document.getElementById('inject-chaos-btn');
    if (chaosBtn) {
      chaosBtn.addEventListener('click', () => this.triggerChaosInjection());
    }

    const refreshBtn = document.getElementById('global-refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => this.refreshAllData());
    }

    // Modal background dismissals
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove('active');
        }
      });
    });
  },

  async refreshDashboardStats() {
    try {
      const stats = await API.getDashboardStats();

      const elActiveOrders = document.getElementById('kpi-active-orders');
      if (elActiveOrders) elActiveOrders.innerText = stats.active_orders;

      const elTotalUnits = document.getElementById('kpi-total-units');
      if (elTotalUnits) elTotalUnits.innerText = stats.total_physical_units.toLocaleString();

      const elBinsUsed = document.getElementById('kpi-bins-used');
      if (elBinsUsed) elBinsUsed.innerText = `${stats.bins_in_use} / ${stats.total_bins}`;

      const elExceptions = document.getElementById('kpi-open-exceptions');
      if (elExceptions) {
        elExceptions.innerText = stats.open_exceptions;
        const navExcBadge = document.getElementById('nav-exceptions-badge');
        if (navExcBadge) navExcBadge.innerText = stats.open_exceptions;
      }

      const elDispatched = document.getElementById('kpi-dispatched');
      if (elDispatched) elDispatched.innerText = stats.dispatched_orders;

      // Update Pipeline Station Flow Counters
      const counts = stats.order_counts || {};
      const elPipeCreated = document.getElementById('pipe-count-created');
      if (elPipeCreated) elPipeCreated.innerText = counts['created'] || 0;

      const elPipeAlloc = document.getElementById('pipe-count-allocated');
      if (elPipeAlloc) elPipeAlloc.innerText = (counts['allocated'] || 0) + (counts['partially_allocated'] || 0);

      const elPipePick = document.getElementById('pipe-count-picking');
      if (elPipePick) elPipePick.innerText = counts['picking'] || 0;

      const elPipePack = document.getElementById('pipe-count-packing');
      if (elPipePack) elPipePack.innerText = (counts['picked'] || 0) + (counts['packing'] || 0);

      const elPipeQC = document.getElementById('pipe-count-qc');
      if (elPipeQC) elPipeQC.innerText = counts['qc_passed'] || 0;

      const elPipeDisp = document.getElementById('pipe-count-dispatched');
      if (elPipeDisp) elPipeDisp.innerText = counts['dispatched'] || 0;

    } catch (err) {
      console.error('Error refreshing dashboard KPIs:', err);
    }
  },

  async refreshAllData() {
    this.showToast('🔄 Refreshing all warehouse subsystems...', 'info');
    await this.refreshDashboardStats();
    await OrdersView.loadOrders();
    await PickerView.loadTasks();
    await PackingView.loadPackingOrders();
    await ExceptionsView.loadExceptions();
    await InventoryView.loadInventoryData();
    await DispatchView.loadDispatchData();
    await AnalyticsView.loadLogs();
  },

  async triggerChaosInjection() {
    try {
      const res = await API.injectChaos();
      this.showToast(`⚡ Simulation Event: ${res.event}`, 'warning');
      await this.refreshAllData();
    } catch (err) {
      this.showToast('Failed to inject chaos: ' + err.message, 'danger');
    }
  },

  setupLiveEventStream() {
    try {
      this.eventSource = new EventSource('/api/events');
      this.eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'heartbeat') {
          const telemetryEl = document.getElementById('live-telemetry-text');
          if (telemetryEl) {
            telemetryEl.innerText = `Active Docks: ${data.active_dock_pickups} • Conveyor: ${data.conveyor_speed_fps} ft/s`;
          }
        }
      };
    } catch (err) {
      console.warn('SSE Live Stream not supported or offline:', err);
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div style="flex: 1;">${message}</div>
      <button style="background:none;border:none;color:var(--text-muted);cursor:pointer;" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, 4500);
  }
};

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
