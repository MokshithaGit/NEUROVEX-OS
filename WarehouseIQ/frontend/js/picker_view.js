/**
 * WarehouseIQ Handheld Picker Terminal & Optical Barcode Scanner Simulator
 */

const PickerView = {
  activeTasks: [],
  currentTaskIndex: 0,
  audioCtx: null,

  async init() {
    await this.loadTasks();
    this.bindEvents();
  },

  playScanSound() {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(2200, this.audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch (e) {
      console.log('Audio not supported or blocked');
    }
  },

  bindEvents() {
    const scanBtn = document.getElementById('simulate-scan-btn');
    if (scanBtn) {
      scanBtn.addEventListener('click', () => this.simulateBarcodeScan());
    }

    const confirmPickBtn = document.getElementById('confirm-pick-btn');
    if (confirmPickBtn) {
      confirmPickBtn.addEventListener('click', () => this.confirmCurrentPick());
    }

    const nextTaskBtn = document.getElementById('next-task-btn');
    if (nextTaskBtn) {
      nextTaskBtn.addEventListener('click', () => {
        if (this.currentTaskIndex < this.activeTasks.length - 1) {
          this.currentTaskIndex++;
          this.renderTerminal();
        }
      });
    }

    const prevTaskBtn = document.getElementById('prev-task-btn');
    if (prevTaskBtn) {
      prevTaskBtn.addEventListener('click', () => {
        if (this.currentTaskIndex > 0) {
          this.currentTaskIndex--;
          this.renderTerminal();
        }
      });
    }
  },

  async loadTasks() {
    try {
      this.activeTasks = await API.getPickerTasks();
      this.currentTaskIndex = 0;
      this.renderTerminal();
    } catch (err) {
      console.error('Failed to load picker tasks:', err);
    }
  },

  renderTerminal() {
    const container = document.getElementById('picker-task-details');
    if (!container) return;

    if (this.activeTasks.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          <div style="font-size: 36px;">🎉</div>
          <div style="margin-top: 12px; font-weight: 700; color: var(--neon-emerald); font-size: 16px;">All Pick Queues Clear!</div>
          <div style="font-size: 13px; margin-top: 4px;">No active orders currently awaiting picking. Create new orders or inject chaos to test.</div>
        </div>
      `;
      return;
    }

    const task = this.activeTasks[this.currentTaskIndex];
    const taskCounter = document.getElementById('picker-task-counter');
    if (taskCounter) {
      taskCounter.innerText = `Task ${this.currentTaskIndex + 1} of ${this.activeTasks.length}`;
    }

    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px;">
        <div>
          <span class="badge badge-${task.customer_tier}">${task.customer_tier.toUpperCase()} PRIORITY</span>
          <div style="font-size: 16px; font-weight: 800; margin-top: 4px; letter-spacing: -0.02em;">${task.order_number}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 11px; color: var(--text-muted); font-weight: 600;">Target Bin:</div>
          <div style="font-size: 18px; font-weight: 900; color: #00f0ff; font-family: var(--font-mono); text-shadow: 0 0 10px rgba(0, 240, 255, 0.4);">${task.bin_code || 'A1-S1'}</div>
        </div>
      </div>

      <div style="background: var(--bg-surface); border: 1px solid var(--border-medium); border-radius: var(--radius-md); padding: 16px; margin-bottom: 14px;">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="font-size: 40px; background: var(--bg-card); padding: 8px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            ${task.image_emoji || '📦'}
          </div>
          <div>
            <div style="font-size: 15px; font-weight: 700;">${task.product_name}</div>
            <div style="font-size: 12px; font-family: var(--font-mono); color: var(--neon-cyan);">${task.sku}</div>
            ${task.is_fragile ? '<span class="badge badge-danger" style="margin-top: 6px; font-size: 10.5px;">⚠️ FRAGILE / HANDLE WITH CARE</span>' : ''}
          </div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
        <div class="bin-metric-badge">
          <span class="text-muted">Aisle / Shelf:</span>
          <strong>Aisle ${task.aisle || 'A'} • Shelf ${task.shelf || '1'}</strong>
        </div>
        <div class="bin-metric-badge">
          <span class="text-muted">Pick Quantity:</span>
          <strong style="color: var(--neon-emerald); font-size: 16px; font-family: var(--font-mono);">${task.quantity_requested} Units</strong>
        </div>
      </div>
    `;
  },

  simulateBarcodeScan() {
    if (this.activeTasks.length === 0) return;
    const task = this.activeTasks[this.currentTaskIndex];
    const scannerMsg = document.getElementById('scanner-status-msg');

    if (scannerMsg) {
      scannerMsg.innerHTML = `<span style="color: var(--neon-amber); font-weight: 700;">🔍 Optical Beam Decoding...</span>`;
      setTimeout(() => {
        this.playScanSound();
        scannerMsg.innerHTML = `<span style="color: var(--neon-emerald); font-weight: 800; text-shadow: 0 0 10px var(--neon-emerald-glow);">✓ MATCH: [BARCODE-${task.sku}] VERIFIED</span>`;
        App.showToast(`Scanned SKU: ${task.sku} verified!`, 'success');
      }, 400);
    }
  },

  async confirmCurrentPick() {
    if (this.activeTasks.length === 0) return;
    const task = this.activeTasks[this.currentTaskIndex];

    try {
      await API.advanceOrderStatus(task.order_id, 'picked');
      App.showToast(`✅ Pick Complete: Order ${task.order_number} sent to Packing Station #1.`, 'success');
      await this.loadTasks();
      App.refreshDashboardStats();
    } catch (err) {
      App.showToast('Error confirming pick: ' + err.message, 'danger');
    }
  },

  reportIssueFromPicker() {
    if (this.activeTasks.length === 0) return;
    const task = this.activeTasks[this.currentTaskIndex];
    ExceptionsView.openReportModalForBin(task.bin_id || 'BIN_A1-S1', task.sku, task.order_id);
  }
};
