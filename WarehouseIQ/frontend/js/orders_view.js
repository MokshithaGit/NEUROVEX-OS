/**
 * WarehouseIQ Order Management & Lifecycle Pipeline
 */

const OrdersView = {
  orders: [],
  currentFilter: 'all',
  selectedOrder: null,

  async init() {
    await this.loadOrders();
    this.bindEvents();
  },

  bindEvents() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.order-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.getAttribute('data-status');
        this.renderTable();
      });
    });

    // Search input
    const searchInput = document.getElementById('order-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        this.renderTable(query);
      });
    }
  },

  async loadOrders() {
    try {
      this.orders = await API.getOrders();
      this.renderTable();
    } catch (err) {
      console.error('Failed to load orders:', err);
    }
  },

  renderTable(searchQuery = '') {
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;

    let filtered = this.orders;
    if (this.currentFilter !== 'all') {
      filtered = filtered.filter(o => o.status === this.currentFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(o => 
        o.order_number.toLowerCase().includes(searchQuery) ||
        o.customer_name.toLowerCase().includes(searchQuery) ||
        o.id.toLowerCase().includes(searchQuery)
      );
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">No orders found matching filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(ord => {
      const tierBadge = `badge-${ord.customer_tier}`;
      const statusBadge = `badge-status-${ord.status}`;
      const scoreColor = ord.priority_score >= 85 ? 'var(--accent-rose)' : (ord.priority_score >= 70 ? 'var(--accent-amber)' : 'var(--primary)');

      return `
        <tr>
          <td>
            <div style="font-weight: 700; font-family: var(--font-mono);">${ord.order_number}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${ord.id}</div>
          </td>
          <td>
            <div style="font-weight: 600;">${ord.customer_name}</div>
            <span class="badge ${tierBadge}">${ord.customer_tier.toUpperCase()}</span>
          </td>
          <td>
            <div class="priority-meter">
              <div class="priority-bar-bg">
                <div class="priority-bar-fill" style="width: ${ord.priority_score}%; background-color: ${scoreColor};"></div>
              </div>
              <span class="priority-score-num" style="color: ${scoreColor};">${ord.priority_score}</span>
            </div>
            <div style="font-size: 10.5px; color: var(--text-muted); text-transform: uppercase;">${ord.priority_level}</div>
          </td>
          <td>
            <span class="badge ${statusBadge}">${ord.status.replace('_', ' ')}</span>
          </td>
          <td>
            <div style="font-size: 12.5px;">${ord.sla_deadline.split(' ')[1] || ord.sla_deadline}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${ord.shipping_method}</div>
          </td>
          <td>
            <span style="font-weight: 600;">${ord.items ? ord.items.length : 0} items</span>
          </td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="OrdersView.openOrderDetails('${ord.id}')">
              Manage ⚙️
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  async openOrderDetails(orderId) {
    try {
      const ord = await API.getOrderDetails(orderId);
      this.selectedOrder = ord;

      const modal = document.getElementById('order-detail-modal');
      const content = document.getElementById('order-detail-modal-content');
      if (!modal || !content) return;

      const itemsHtml = ord.items.map(item => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--bg-card); border-radius: var(--radius-md); border: 1px solid var(--border-subtle); margin-bottom: 8px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 20px;">${item.image_emoji || '📦'}</span>
            <div>
              <div style="font-weight: 600; font-size: 13px;">${item.product_name}</div>
              <div style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted);">${item.sku}</div>
            </div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 13px; font-weight: 700;">Req: ${item.quantity_requested} | Alloc: ${item.quantity_allocated}</div>
            <span class="badge ${item.quantity_allocated >= item.quantity_requested ? 'badge-status-allocated' : 'badge-status-partially_allocated'}">
              ${item.status}
            </span>
          </div>
        </div>
      `).join('');

      content.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <div>
            <h3 style="font-size: 18px;">${ord.order_number}</h3>
            <div style="font-size: 12.5px; color: var(--text-muted);">${ord.customer_name} • <span class="badge badge-${ord.customer_tier}">${ord.customer_tier.toUpperCase()}</span></div>
          </div>
          <span class="badge badge-status-${ord.status}">${ord.status.replace('_', ' ')}</span>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
          <div class="bin-metric-badge"><span class="text-muted">Priority Score:</span> <strong>${ord.priority_score} / 100 (${ord.priority_level.toUpperCase()})</strong></div>
          <div class="bin-metric-badge"><span class="text-muted">SLA Deadline:</span> <strong>${ord.sla_deadline}</strong></div>
          <div class="bin-metric-badge"><span class="text-muted">Shipping Method:</span> <strong>${ord.shipping_method}</strong></div>
          <div class="bin-metric-badge"><span class="text-muted">Assigned Dock / Carrier:</span> <strong>${ord.assigned_dock || 'Unassigned'} • ${ord.carrier || 'Standard'}</strong></div>
        </div>

        ${ord.notes ? `<div style="background: hsla(212, 100%, 50%, 0.08); border-left: 3px solid var(--primary); padding: 10px; font-size: 12.5px; margin-bottom: 16px; border-radius: var(--radius-sm);">${ord.notes}</div>` : ''}

        <div style="font-size: 13px; font-weight: 600; margin-bottom: 8px;">Order Line Items:</div>
        <div style="max-height: 200px; overflow-y: auto; margin-bottom: 18px;">
          ${itemsHtml}
        </div>

        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button class="btn btn-primary btn-sm" onclick="OrdersView.allocateSelectedOrder()">
            🔄 Run Smart Allocation
          </button>
          <button class="btn btn-success btn-sm" onclick="OrdersView.advanceSelectedOrder()">
            ⏩ Advance Pipeline (${ord.status})
          </button>
          <button class="btn btn-secondary btn-sm" onclick="OrdersView.showOrderPickRoute()">
            🗺️ View Pick Route on Map
          </button>
        </div>
      `;

      modal.classList.add('active');
    } catch (err) {
      App.showToast('Failed to open order details: ' + err.message, 'danger');
    }
  },

  closeOrderDetails() {
    const modal = document.getElementById('order-detail-modal');
    if (modal) modal.classList.remove('active');
  },

  async allocateSelectedOrder() {
    if (!this.selectedOrder) return;
    try {
      const res = await API.allocateOrder(this.selectedOrder.id);
      App.showToast(`Allocation Complete! Order status: ${res.order_status}`, 'success');
      this.closeOrderDetails();
      await this.loadOrders();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Allocation failed: ' + err.message, 'danger');
    }
  },

  async advanceSelectedOrder() {
    if (!this.selectedOrder) return;
    try {
      const res = await API.advanceOrderStatus(this.selectedOrder.id);
      App.showToast(`Order advanced to: ${res.new_status}`, 'success');
      this.closeOrderDetails();
      await this.loadOrders();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Error advancing order: ' + err.message, 'danger');
    }
  },

  showOrderPickRoute() {
    if (!this.selectedOrder) return;
    this.closeOrderDetails();
    App.navigateToTab('map-tab');
    WarehouseMap.displayRouteForOrder(this.selectedOrder.id);
  },

  openNewOrderModal() {
    const modal = document.getElementById('new-order-modal');
    if (modal) modal.classList.add('active');
  },

  closeNewOrderModal() {
    const modal = document.getElementById('new-order-modal');
    if (modal) modal.classList.remove('active');
  },

  async submitNewOrder(e) {
    e.preventDefault();
    const custName = document.getElementById('create-order-customer').value;
    const tier = document.getElementById('create-order-tier').value;
    const sla = document.getElementById('create-order-sla').value;
    const ship = document.getElementById('create-order-shipping').value;
    const sku = document.getElementById('create-order-sku').value;
    const qty = parseInt(document.getElementById('create-order-qty').value) || 1;

    try {
      const res = await API.createOrder({
        customer_name: custName,
        customer_tier: tier,
        sla_hours: parseInt(sla),
        shipping_method: ship,
        items: [{ sku, quantity: qty }],
        auto_allocate: true
      });

      App.showToast(`✅ Order ${res.order_number} created with Priority Score ${res.priority_score}!`, 'success');
      this.closeNewOrderModal();
      await this.loadOrders();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Failed to create order: ' + err.message, 'danger');
    }
  }
};
