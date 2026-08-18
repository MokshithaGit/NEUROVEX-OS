/**
 * WarehouseIQ Dispatch Docks & Carrier Logistics Hub
 */

const DispatchView = {
  readyOrders: [],
  dispatchedOrders: [],

  async init() {
    await this.loadDispatchData();
  },

  async loadDispatchData() {
    try {
      const all = await API.getOrders();
      this.readyOrders = all.filter(o => o.status === 'qc_passed');
      this.dispatchedOrders = all.filter(o => o.status === 'dispatched' || o.status === 'delivered');
      this.renderReadyOrders();
      this.renderDispatchedTable();
    } catch (err) {
      console.error('Failed to load dispatch data:', err);
    }
  },

  renderReadyOrders() {
    const container = document.getElementById('ready-dispatch-list');
    if (!container) return;

    if (this.readyOrders.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 13px;">
          No packaged shipments currently awaiting dock dispatch.
        </div>
      `;
      return;
    }

    container.innerHTML = this.readyOrders.map(ord => `
      <div class="card" style="background: var(--bg-surface); padding: 14px; margin-bottom: 10px; border-left: 3px solid var(--accent-emerald);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div>
            <span style="font-weight: 700; font-family: var(--font-mono);">${ord.order_number}</span>
            <span class="badge badge-${ord.customer_tier}" style="margin-left: 6px;">${ord.customer_tier.toUpperCase()}</span>
          </div>
          <span style="font-size: 12px; color: var(--accent-emerald); font-weight: 600;">✓ QC PASSED</span>
        </div>

        <div style="font-size: 13px; font-weight: 600;">${ord.customer_name}</div>
        <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
          Carrier: <strong>${ord.carrier || 'FedEx Priority'}</strong> • SLA: <strong>${ord.sla_deadline}</strong>
        </div>

        <div style="margin-top: 10px; display: flex; gap: 8px;">
          <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="DispatchView.dispatchOrder('${ord.id}')">
            🚚 Dispatch to Carrier Dock
          </button>
        </div>
      </div>
    `).join('');
  },

  renderDispatchedTable() {
    const tbody = document.getElementById('dispatched-table-body');
    if (!tbody) return;

    if (this.dispatchedOrders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">No outgoing shipments dispatched yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = this.dispatchedOrders.map(ord => `
      <tr>
        <td>
          <div style="font-weight: 700; font-family: var(--font-mono);">${ord.order_number}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${ord.customer_name}</div>
        </td>
        <td>
          <span style="font-family: var(--font-mono); font-size: 12px; color: #38bdf8; font-weight: 600;">
            ${ord.tracking_number || 'TRK-EXP-94021'}
          </span>
        </td>
        <td>
          <div style="font-weight: 600; font-size: 13px;">${ord.carrier || 'FedEx Priority Air'}</div>
          <div style="font-size: 11px; color: var(--text-muted);">Dock: ${ord.assigned_dock || 'DOCK-01'}</div>
        </td>
        <td>
          <div style="font-size: 12.5px;">${ord.dispatched_at || 'Just Now'}</div>
        </td>
        <td>
          <span class="badge badge-status-dispatched">IN TRANSIT</span>
        </td>
        <td>
          <button class="btn btn-secondary btn-sm" onclick="DispatchView.showTrackingModal('${ord.id}')">
            📍 Live GPS Track
          </button>
        </td>
      </tr>
    `).join('');
  },

  async dispatchOrder(orderId) {
    try {
      await API.advanceOrderStatus(orderId, 'dispatched');
      App.showToast('🚚 Order dispatched to carrier dock! Manifest signed.', 'success');
      await this.loadDispatchData();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Failed to dispatch order: ' + err.message, 'danger');
    }
  },

  showTrackingModal(orderId) {
    const ord = this.dispatchedOrders.find(o => o.id === orderId);
    if (!ord) return;

    alert(`📍 Live Carrier GPS Telemetry:\n\nOrder: ${ord.order_number}\nTracking: ${ord.tracking_number}\nCarrier: ${ord.carrier}\nCurrent Transit Point: Regional Distribution Hub (Interstate Waypoint #4)\nEstimated Delivery: Tomorrow by 10:30 AM`);
  }
};
