/**
 * WarehouseIQ Inventory Health & Predictive Reorder Hub
 */

const InventoryView = {
  inventorySummary: null,
  purchaseOrders: [],

  async init() {
    await this.loadInventoryData();
    await this.loadPurchaseOrders();
    this.bindEvents();
  },

  bindEvents() {
    const createPoBtn = document.getElementById('create-po-modal-btn');
    if (createPoBtn) {
      createPoBtn.addEventListener('click', () => this.openCreatePoModal());
    }
  },

  async loadInventoryData() {
    try {
      this.inventorySummary = await API.getInventorySummary();
      this.renderInventoryTable();
    } catch (err) {
      console.error('Failed to load inventory summary:', err);
    }
  },

  async loadPurchaseOrders() {
    try {
      this.purchaseOrders = await API.getPurchaseOrders();
      this.renderPurchaseOrdersTable();
    } catch (err) {
      console.error('Failed to load purchase orders:', err);
    }
  },

  renderInventoryTable() {
    const tbody = document.getElementById('inventory-table-body');
    if (!tbody || !this.inventorySummary) return;

    const products = this.inventorySummary.products || [];

    tbody.innerHTML = products.map(p => {
      let statusBadge = 'badge-standard';
      if (p.stock_status === 'HEALTHY') statusBadge = 'badge-status-qc_passed';
      else if (p.stock_status === 'REORDER_RECOMMENDED') statusBadge = 'badge-status-packing';
      else if (p.stock_status === 'CRITICAL_LOW' || p.stock_status === 'OUT_OF_STOCK') statusBadge = 'badge-danger';

      return `
        <tr>
          <td>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 22px;">${p.image_emoji || '📦'}</span>
              <div>
                <div style="font-weight: 600;">${p.name}</div>
                <div style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted);">${p.sku}</div>
              </div>
            </div>
          </td>
          <td>
            <span class="badge badge-standard">${p.category}</span>
            <span class="badge ${p.abc_class === 'A' ? 'badge-vip' : 'badge-standard'}" style="margin-left: 4px;">Class ${p.abc_class}</span>
          </td>
          <td>
            <div style="font-size: 14px; font-weight: 700; font-family: var(--font-mono);">${p.total_available} Units</div>
            <div style="font-size: 11px; color: var(--text-muted);">Reserved: ${p.total_reserved}</div>
          </td>
          <td>
            <div style="font-size: 12.5px;">Safety: <strong>${p.min_safety_stock}</strong></div>
            <div style="font-size: 11px; color: var(--text-muted);">Reorder Pt: ${p.reorder_point}</div>
          </td>
          <td>
            <div style="font-weight: 700; font-family: var(--font-mono); color: ${p.days_of_inventory < 5 ? 'var(--accent-rose)' : 'var(--text-main)'};">
              ${p.days_of_inventory} Days
            </div>
            <div style="font-size: 10.5px; color: var(--text-muted);">Burn: ~${p.daily_velocity}/day</div>
          </td>
          <td>
            <span class="badge ${statusBadge}">${p.stock_status.replace(/_/g, ' ')}</span>
          </td>
          <td>
            <button class="btn btn-secondary btn-sm" onclick="InventoryView.autoCreatePO('${p.sku}')">
              🛒 Reorder PO
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  renderPurchaseOrdersTable() {
    const tbody = document.getElementById('po-table-body');
    if (!tbody) return;

    if (this.purchaseOrders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">No active replenishment purchase orders.</td></tr>`;
      return;
    }

    tbody.innerHTML = this.purchaseOrders.map(po => {
      const isReceived = po.status === 'received';

      return `
        <tr>
          <td>
            <div style="font-weight: 700; font-family: var(--font-mono);">${po.po_number}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${po.id}</div>
          </td>
          <td>
            <div style="font-weight: 600;">${po.product_name}</div>
            <div style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted);">${po.sku}</div>
          </td>
          <td>
            <div style="font-size: 12.5px;">${po.supplier_name}</div>
          </td>
          <td>
            <div style="font-size: 14px; font-weight: 700; font-family: var(--font-mono);">${po.quantity} Units</div>
            <div style="font-size: 11px; color: var(--text-muted);">Dest: ${po.bin_code || po.destination_bin_id || 'A1-S1'}</div>
          </td>
          <td>
            <span class="badge ${isReceived ? 'badge-status-qc_passed' : 'badge-status-packing'}">
              ${po.status.replace('_', ' ').toUpperCase()}
            </span>
          </td>
          <td>
            ${!isReceived ? `
              <button class="btn btn-success btn-sm" onclick="InventoryView.receivePO('${po.id}')">
                📥 Receive & Restock
              </button>
            ` : `
              <span style="font-size: 12px; color: var(--accent-emerald);">✓ Stock Ingested</span>
            `}
          </td>
        </tr>
      `;
    }).join('');
  },

  async autoCreatePO(sku) {
    try {
      const res = await API.createPurchaseOrder({ sku });
      App.showToast(`✅ Purchase Order ${res.po_number} created for ${res.quantity} units!`, 'success');
      await this.loadInventoryData();
      await this.loadPurchaseOrders();
    } catch (err) {
      App.showToast('Failed to generate PO: ' + err.message, 'danger');
    }
  },

  async receivePO(poId) {
    try {
      const res = await API.receivePurchaseOrder(poId);
      App.showToast(`📦 Restock Complete: ${res.message}`, 'success');
      await this.loadInventoryData();
      await this.loadPurchaseOrders();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Error receiving shipment: ' + err.message, 'danger');
    }
  },

  openCreatePoModal() {
    const modal = document.getElementById('create-po-modal');
    if (modal) modal.classList.add('active');
  },

  closeCreatePoModal() {
    const modal = document.getElementById('create-po-modal');
    if (modal) modal.classList.remove('active');
  },

  async submitNewPO(e) {
    e.preventDefault();
    const sku = document.getElementById('po-form-sku').value;
    const qty = parseInt(document.getElementById('po-form-qty').value) || 50;
    const supplier = document.getElementById('po-form-supplier').value;

    try {
      const res = await API.createPurchaseOrder({ sku, quantity: qty, supplier_name: supplier });
      App.showToast(`✅ Purchase Order ${res.po_number} created!`, 'success');
      this.closeCreatePoModal();
      await this.loadInventoryData();
      await this.loadPurchaseOrders();
    } catch (err) {
      App.showToast('Failed to create PO: ' + err.message, 'danger');
    }
  }
};
