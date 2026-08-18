/**
 * WarehouseIQ Exception & Discrepancy Command Center
 * The "Exception -> Decision -> Resolution" closed loop hub.
 */

const ExceptionsView = {
  exceptions: [],

  async init() {
    await this.loadExceptions();
    this.bindEvents();
  },

  bindEvents() {
    const reportBtn = document.getElementById('report-new-exception-btn');
    if (reportBtn) {
      reportBtn.addEventListener('click', () => this.openReportModal());
    }
  },

  async loadExceptions() {
    try {
      this.exceptions = await API.getExceptions();
      this.renderExceptions();
    } catch (err) {
      console.error('Failed to load exceptions:', err);
    }
  },

  renderExceptions() {
    const container = document.getElementById('exceptions-list-container');
    if (!container) return;

    if (this.exceptions.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted);">
          <div style="font-size: 32px;">🛡️</div>
          <div style="margin-top: 10px; font-weight: 600;">Zero Operational Discrepancies</div>
          <div style="font-size: 13px; margin-top: 4px;">All warehouse aisles and stations are operating within nominal parameters.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = this.exceptions.map(exc => {
      const isResolved = exc.status === 'resolved';
      const severityColor = exc.severity === 'critical' ? 'var(--accent-rose)' : (exc.severity === 'high' ? 'var(--accent-amber)' : 'var(--primary)');

      return `
        <div class="card" style="margin-bottom: 16px; border-left: 4px solid ${isResolved ? 'var(--accent-emerald)' : severityColor};">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 15px; font-weight: 700;">${exc.exception_type.replace('_', ' ').toUpperCase()}</span>
                <span class="badge ${isResolved ? 'badge-status-qc_passed' : 'badge-danger'}">${exc.status.toUpperCase()}</span>
                <span class="badge badge-standard" style="text-transform: uppercase;">${exc.severity} SEVERITY</span>
              </div>
              <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                Reported by <strong>${exc.reported_by}</strong> • ${exc.reported_at}
              </div>
            </div>
            <div style="font-size: 13px; font-family: var(--font-mono); font-weight: 700; color: #38bdf8;">
              ${exc.bin_code || exc.bin_id || 'Global'}
            </div>
          </div>

          <p style="font-size: 13.5px; color: var(--text-main); margin-bottom: 12px; line-height: 1.4;">
            ${exc.description}
          </p>

          ${exc.sku ? `
            <div style="display: inline-flex; align-items: center; gap: 6px; background: var(--bg-surface); padding: 4px 10px; border-radius: var(--radius-sm); font-size: 12px; margin-bottom: 12px; border: 1px solid var(--border-subtle);">
              <span>${exc.image_emoji || '📦'}</span>
              <span><strong>${exc.product_name || exc.sku}</strong> (${exc.sku})</span>
            </div>
          ` : ''}

          <!-- AI Decision Engine Recommendation Box -->
          <div style="background: linear-gradient(135deg, hsla(212, 100%, 50%, 0.08), var(--bg-surface)); border: 1px solid hsla(212, 100%, 50%, 0.25); border-radius: var(--radius-md); padding: 12px; margin-bottom: 14px;">
            <div style="font-size: 11.5px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 4px;">
              🧠 Autonomous AI Resolution Strategy
            </div>
            <div style="font-size: 13px; color: var(--text-main); line-height: 1.4;">
              ${exc.ai_recommendation || 'Auto-reroute to secondary lot and quarantine defective bin item.'}
            </div>
            ${exc.ai_action_taken ? `
              <div style="margin-top: 6px; font-size: 12px; color: var(--accent-emerald); font-weight: 600;">
                ✓ Action Executed: ${exc.ai_action_taken}
              </div>
            ` : ''}
          </div>

          ${!isResolved ? `
            <div style="display: flex; gap: 10px;">
              <button class="btn btn-primary btn-sm" onclick="ExceptionsView.resolveException('${exc.id}')">
                ⚡ Resolve Autonomously with AI
              </button>
              <button class="btn btn-secondary btn-sm" onclick="App.navigateToTab('map-tab'); WarehouseMap.calculateRouteForBin('${exc.bin_id}')">
                🗺️ Locate Bin on Map
              </button>
            </div>
          ` : `
            <div style="font-size: 12px; color: var(--text-muted);">
              Resolved at ${exc.resolved_at} by <strong>${exc.resolved_by || 'Autonomous AI'}</strong>
            </div>
          `}
        </div>
      `;
    }).join('');
  },

  async resolveException(exceptionId) {
    try {
      const res = await API.resolveException(exceptionId);
      App.showToast(`✅ ${res.message || 'Exception resolved successfully!'}`, 'success');
      await this.loadExceptions();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Error resolving exception: ' + err.message, 'danger');
    }
  },

  openReportModal() {
    const modal = document.getElementById('report-exception-modal');
    if (modal) modal.classList.add('active');
  },

  openReportModalForBin(binId, sku = '', orderId = '') {
    this.openReportModal();
    const binInput = document.getElementById('report-exc-bin');
    const skuInput = document.getElementById('report-exc-sku');
    const orderInput = document.getElementById('report-exc-order');

    if (binInput) binInput.value = binId;
    if (skuInput) skuInput.value = sku;
    if (orderInput) orderInput.value = orderId;
  },

  closeReportModal() {
    const modal = document.getElementById('report-exception-modal');
    if (modal) modal.classList.remove('active');
  },

  async submitNewException(e) {
    e.preventDefault();
    const type = document.getElementById('report-exc-type').value;
    const severity = document.getElementById('report-exc-severity').value;
    const binId = document.getElementById('report-exc-bin').value;
    const sku = document.getElementById('report-exc-sku').value;
    const orderId = document.getElementById('report-exc-order').value;
    const desc = document.getElementById('report-exc-desc').value;

    try {
      await API.reportException({
        exception_type: type,
        severity: severity,
        bin_id: binId,
        sku: sku,
        order_id: orderId,
        description: desc,
        reported_by: 'Floor Supervisor'
      });

      App.showToast('⚠️ Exception logged & AI Decision engine dispatched!', 'warning');
      this.closeReportModal();
      await this.loadExceptions();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Failed to report exception: ' + err.message, 'danger');
    }
  }
};
