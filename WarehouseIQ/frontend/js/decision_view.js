/**
 * WarehouseIQ Decision Intelligence & "What-If" Scenario Simulator
 * Showcases the competitive edge: Autonomous decision-making, priority preemption, and edge cases.
 */

const DecisionView = {
  scenarios: [],
  selectedScenarioId: 'SCENARIO_STOCK_SHORTAGE',
  lastResultData: null,

  async init() {
    try {
      this.scenarios = await API.getScenarios();
      this.renderScenarioList();
      this.runSelectedScenario();
    } catch (err) {
      console.error('Failed to initialize Decision View:', err);
    }
  },

  renderScenarioList() {
    const container = document.getElementById('scenario-list-container');
    if (!container) return;

    container.innerHTML = this.scenarios.map(sc => `
      <div class="scenario-item ${sc.id === this.selectedScenarioId ? 'active' : ''}" onclick="DecisionView.selectScenario('${sc.id}')">
        <div class="scenario-badge">${sc.badge}</div>
        <div class="scenario-name">${sc.title}</div>
        <div class="scenario-desc">${sc.description}</div>
      </div>
    `).join('');
  },

  selectScenario(id) {
    this.selectedScenarioId = id;
    this.renderScenarioList();
    this.runSelectedScenario();
  },

  async runSelectedScenario() {
    const resultContainer = document.getElementById('decision-result-container');
    if (!resultContainer) return;

    resultContainer.innerHTML = `
      <div style="text-align: center; padding: 50px; color: var(--text-muted);">
        <div style="font-size: 34px; animation: pulse-ring 1.5s infinite;">🧠</div>
        <div style="margin-top: 14px; font-weight: 700; color: #00f0ff; font-size: 16px;">AI Decision Engine Evaluating Multi-Objective Optimization Constraints...</div>
        <div style="font-size: 12px; margin-top: 4px; font-family: var(--font-mono);">Evaluating: SLA penalties, Tier Weights, FIFO vs FEFO, Split wave costs</div>
      </div>
    `;

    try {
      const result = await API.runScenario(this.selectedScenarioId);
      this.lastResultData = result;
      this.renderDecisionResult(result);
    } catch (err) {
      resultContainer.innerHTML = `<div class="card" style="border-color: var(--neon-rose); color: var(--neon-rose);">Simulation Error: ${err.message}</div>`;
    }
  },

  renderDecisionResult(result) {
    const container = document.getElementById('decision-result-container');
    if (!container) return;

    // Handle Scenario 1: Shortage Dilemma
    if (result.evaluated_strategies) {
      const urgent = result.urgent_order;
      const std = result.standard_order;
      const recommended = result.evaluated_strategies.find(s => s.is_selected);
      const naive = result.evaluated_strategies.find(s => s.strategy_id === 'STRAT_NAIVE_FIFO');

      container.innerHTML = `
        <div class="card" style="border-left: 4px solid var(--neon-cyan); margin-bottom: 20px; box-shadow: var(--shadow-neon);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-size: 17px; font-weight: 800; letter-spacing: -0.02em;">📦 Problem Scenario: ${result.scenario}</span>
            <span class="badge badge-vip">Live AI Execution</span>
          </div>
          <p style="font-size: 14px; color: var(--text-muted);">
            Target Product: <strong style="color: #ffffff;">${result.sku_name} (${result.target_sku})</strong> | Unit Value: <strong>$${result.unit_price}</strong> | Available in Bins: <strong style="color: var(--neon-amber); font-family: var(--font-mono); font-size: 15px;">${result.available_physical_units} Units</strong>
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 16px;">
            <div style="background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid rgba(244, 63, 94, 0.3); border-left: 3px solid var(--neon-rose);">
              <div style="font-size: 11.5px; color: var(--neon-rose); font-weight: 800; text-transform: uppercase;">🚨 ORDER 1 (VIP / CRITICAL SLA)</div>
              <div style="font-size: 15px; font-weight: 800; margin-top: 2px;">${urgent.customer}</div>
              <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">
                Requested: <strong style="color: #ffffff;">${urgent.units_requested} Units</strong> • SLA Deadline: <strong style="color: var(--neon-rose);">${urgent.sla_deadline}</strong> (${urgent.shipping})
              </div>
            </div>

            <div style="background: var(--bg-surface); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); border-left: 3px solid var(--neon-cyan);">
              <div style="font-size: 11.5px; color: var(--neon-cyan); font-weight: 800; text-transform: uppercase;">📦 ORDER 2 (STANDARD GROUND)</div>
              <div style="font-size: 15px; font-weight: 800; margin-top: 2px;">${std.customer}</div>
              <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">
                Requested: <strong style="color: #ffffff;">${std.units_requested} Units</strong> • SLA Deadline: <strong>${std.sla_deadline}</strong> (${std.shipping})
              </div>
            </div>
          </div>
        </div>

        <div style="font-size: 15px; font-weight: 800; margin-bottom: 12px;">⚖️ Multi-Strategy Optimization Matrix:</div>
        
        <div class="comparison-columns">
          <!-- Naive Strategy -->
          <div class="strategy-card" style="border-left: 3px solid var(--neon-rose);">
            <div class="strategy-title" style="color: var(--neon-rose);">${naive.title}</div>
            <div class="strategy-desc">${naive.description}</div>

            <div class="strategy-metric-row">
              <span class="text-muted">VIP SLA Breach:</span>
              <strong style="color: var(--neon-rose);">YES (Critical Breach)</strong>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Fulfillment Outcome:</span>
              <span>${naive.outcome}</span>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Financial Exposure:</span>
              <strong style="color: var(--neon-rose);">-$1,800 Penalty + Account Churn Risk</strong>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Algorithm Confidence:</span>
              <span style="font-family: var(--font-mono); font-weight: 700;">${naive.recommendation_score} / 100</span>
            </div>
          </div>

          <!-- Autonomous Strategy -->
          <div class="strategy-card recommended" style="box-shadow: 0 0 30px var(--neon-emerald-glow);">
            <div class="recommended-ribbon">⭐ AI Optimal Recommendation</div>
            <div class="strategy-title" style="color: var(--neon-emerald);">${recommended.title}</div>
            <div class="strategy-desc">${recommended.description}</div>

            <div class="strategy-metric-row">
              <span class="text-muted">VIP SLA Breach:</span>
              <strong style="color: var(--neon-emerald);">ZERO BREACH (100% Protected)</strong>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Fulfillment Outcome:</span>
              <span>${recommended.outcome}</span>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Value Protected:</span>
              <strong style="color: var(--neon-emerald);">+$1,800.00 Saved</strong>
            </div>
            <div class="strategy-metric-row">
              <span class="text-muted">Algorithm Confidence:</span>
              <span style="font-family: var(--font-mono); font-weight: 800; color: var(--neon-emerald); font-size: 15px;">${recommended.recommendation_score} / 100</span>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: 20px; background: linear-gradient(135deg, rgba(0, 240, 255, 0.08), var(--bg-card)); border: 1px solid rgba(0, 240, 255, 0.3);">
          <div style="font-size: 15px; font-weight: 800; color: #00f0ff; margin-bottom: 6px;">🧠 Explainable AI Rationale:</div>
          <p style="font-size: 13.5px; color: var(--text-main); line-height: 1.6;">${result.ai_rationale}</p>

          <div style="font-size: 13.5px; font-weight: 700; margin-top: 14px; margin-bottom: 8px;">Autonomous Execution Plan:</div>
          <ul style="padding-left: 20px; font-size: 13px; color: var(--text-muted); line-height: 1.6;">
            ${recommended.execution_steps.map(step => `<li>${step}</li>`).join('')}
          </ul>

          <div style="margin-top: 20px; display: flex; gap: 14px;">
            <button class="btn btn-primary btn-lg" onclick="DecisionView.executeOptimalDecision()">
              ⚡ Execute Autonomous Decision Plan
            </button>
            <button class="btn btn-secondary" onclick="App.navigateToTab('orders-tab')">
              👁️ View Live Orders Table
            </button>
          </div>
        </div>
      `;
    } else {
      // Trace-based scenario (Damaged pick, rush influx, expiry)
      container.innerHTML = `
        <div class="card" style="border-left: 4px solid var(--neon-emerald); box-shadow: 0 0 25px var(--neon-emerald-glow);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
            <div style="font-size: 17px; font-weight: 800;">${result.scenario}</div>
            <span class="badge badge-vip">Autonomous AI Resolved</span>
          </div>

          ${result.waste_cost_saved ? `<div style="font-size: 15px; color: var(--neon-emerald); font-weight: 800; margin-bottom: 10px;">💰 Value Protected: ${result.waste_cost_saved}</div>` : ''}

          <div style="font-size: 13.5px; font-weight: 700; margin-top: 14px; margin-bottom: 8px;">System Execution Trace:</div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${result.execution_trace.map(step => `
              <div style="background: var(--bg-surface); padding: 12px 16px; border-radius: var(--radius-md); font-size: 13.5px; border-left: 3px solid var(--neon-emerald);">
                ${step}
              </div>
            `).join('')}
          </div>

          <div style="margin-top: 20px; display: flex; gap: 12px;">
            <button class="btn btn-primary" onclick="App.refreshAllData()">
              🔄 Refresh Dashboard & Live Metrics
            </button>
          </div>
        </div>
      `;
    }
  },

  async executeOptimalDecision() {
    if (!this.lastResultData) return;

    try {
      const res = await API.executeResolution(this.lastResultData);
      App.showToast('✅ Autonomous resolution executed! Stock preempted & split wave queued.', 'success');
      App.refreshAllData();
      this.runSelectedScenario();
    } catch (err) {
      App.showToast('Failed to execute resolution: ' + err.message, 'danger');
    }
  }
};
