/**
 * WarehouseIQ 2D/2.5D Digital Twin Floor Map & Autonomous Robot Simulation
 */

const WarehouseMap = {
  containerId: 'warehouse-svg-floor',
  inspectorId: 'map-inspector-content',
  currentLayout: null,
  selectedBin: null,
  currentRoute: null,
  activeHeatmap: 'none',
  robotPositions: [
    { id: 'AMR-01', x: 140, y: 380, targetAisle: 'A', status: 'Carrying Tote' },
    { id: 'AMR-02', x: 580, y: 380, targetAisle: 'C', status: 'Autonomous Nav' }
  ],

  async init() {
    try {
      this.currentLayout = await API.getWarehouseMap();
      this.render();
      this.bindEvents();
      this.startRobotAnimation();
    } catch (err) {
      console.error('Failed to load warehouse map layout:', err);
    }
  },

  bindEvents() {
    const heatmapSelect = document.getElementById('heatmap-mode-select');
    if (heatmapSelect) {
      heatmapSelect.addEventListener('change', (e) => {
        this.activeHeatmap = e.target.value;
        this.render();
      });
    }

    const clearRouteBtn = document.getElementById('clear-route-btn');
    if (clearRouteBtn) {
      clearRouteBtn.addEventListener('click', () => {
        this.currentRoute = null;
        this.render();
      });
    }
  },

  startRobotAnimation() {
    setInterval(() => {
      // Gentle robot roving simulation
      this.robotPositions.forEach(r => {
        r.x += (Math.random() - 0.5) * 30;
        r.x = Math.max(100, Math.min(850, r.x));
      });
      this.render();
    }, 3000);
  },

  render() {
    const svg = document.getElementById(this.containerId);
    if (!svg || !this.currentLayout) return;

    const { dimensions, zones, bins } = this.currentLayout;
    svg.setAttribute('viewBox', `0 0 ${dimensions.width} ${dimensions.height}`);

    let html = `
      <defs>
        <pattern id="grid-pattern" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="0.7"/>
        </pattern>
        <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
    `;

    // 1. Render Zones background boundaries with Neon Accents
    const zoneBorders = [
      { id: 'ZONE_A', x: 90, y: 70, w: 180, h: 290, color: '#38bdf8', label: 'ZONE A: TECH & HIGH-VELOCITY' },
      { id: 'ZONE_B', x: 310, y: 70, w: 180, h: 290, color: '#34d399', label: 'ZONE B: APPAREL & RETAIL' },
      { id: 'ZONE_C', x: 530, y: 70, w: 180, h: 290, color: '#fbbf24', label: 'ZONE C: INDUSTRIAL TOOLS' },
      { id: 'ZONE_D', x: 750, y: 70, w: 180, h: 290, color: '#22d3ee', label: 'ZONE D: COLD CHAIN (FEFO)' },
      { id: 'ZONE_Q', x: 910, y: 70, w: 80, h: 290, color: '#f87171', label: 'ZONE Q: RMA' }
    ];

    zoneBorders.forEach(z => {
      html += `
        <rect class="zone-rect" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="10" stroke="${z.color}" fill="${z.color}" />
        <text class="aisle-label" x="${z.x + z.w/2}" y="${z.y + 16}">${z.label}</text>
      `;
    });

    // 2. Render Main Transport Highway / Conveyor Line
    html += `
      <line x1="60" y1="380" x2="940" y2="380" stroke="rgba(255,255,255,0.12)" stroke-width="6" stroke-dasharray="12 6" />
      <text x="500" y="374" text-anchor="middle" fill="#64748b" font-size="9" font-family="var(--font-mono)" letter-spacing="2">▲ AUTONOMOUS ROBOT TRANSPORT HIGHWAY ▲</text>
    `;

    // 3. Render Stations & Docks
    // Packing Station
    html += `
      <g transform="translate(40, 405)">
        <rect width="110" height="45" rx="8" fill="#17153b" stroke="#818cf8" stroke-width="1.5" />
        <text x="55" y="24" text-anchor="middle" fill="#c7d2fe" font-size="11" font-weight="700">📦 Packing #1</text>
        <text x="55" y="37" text-anchor="middle" fill="#818cf8" font-size="9" font-family="var(--font-mono)">Scale Ready</text>
      </g>
    `;

    // Staging Area
    html += `
      <g transform="translate(430, 405)">
        <rect width="110" height="45" rx="8" fill="#0c2340" stroke="#38bdf8" stroke-width="1.5" />
        <text x="55" y="24" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="700">🔄 Staging Bay</text>
        <text x="55" y="37" text-anchor="middle" fill="#38bdf8" font-size="9" font-family="var(--font-mono)">Tote Ingestion</text>
      </g>
    `;

    // Docks 1-4
    [1, 2, 3, 4].forEach((dock, i) => {
      const x = 700 + i * 72;
      html += `
        <g transform="translate(${x}, 405)">
          <rect width="64" height="45" rx="8" fill="#042f2e" stroke="#2dd4bf" stroke-width="1.5" />
          <text x="32" y="24" text-anchor="middle" fill="#99f6e4" font-size="10" font-weight="700">🚚 Dock ${dock}</text>
          <text x="32" y="37" text-anchor="middle" fill="#2dd4bf" font-size="8.5" font-family="var(--font-mono)">Active</text>
        </g>
      `;
    });

    // 4. Render Bins
    bins.forEach(bin => {
      let fillColor = '#111726';
      let strokeColor = '#1e293b';

      if (this.activeHeatmap === 'capacity') {
        const util = (bin.current_used / bin.max_capacity);
        if (util > 0.8) fillColor = '#450a0a';
        else if (util > 0.4) fillColor = '#451a03';
        else if (util > 0) fillColor = '#052e16';
      } else if (this.activeHeatmap === 'velocity') {
        if (bin.zone_id === 'ZONE_A') fillColor = '#0c4a6e';
        else if (bin.zone_id === 'ZONE_B') fillColor = '#064e3b';
        else if (bin.zone_id === 'ZONE_D') fillColor = '#164e63';
      }

      if (bin.is_quarantine) {
        fillColor = '#450a0a';
        strokeColor = '#f43f5e';
      }

      const isSelected = this.selectedBin && this.selectedBin.id === bin.id;
      const isRouteStop = this.currentRoute && this.currentRoute.ordered_bins.includes(bin.id);

      if (isSelected || isRouteStop) {
        strokeColor = '#00f0ff';
      }

      html += `
        <g class="bin-node" data-bin-id="${bin.id}" transform="translate(${bin.x_coord}, ${bin.y_coord})">
          <rect class="bin-rect ${isRouteStop ? 'highlighted' : ''} ${bin.is_quarantine ? 'quarantine' : ''}" 
                width="38" height="34" 
                fill="${fillColor}" 
                stroke="${strokeColor}" 
                stroke-width="${isSelected || isRouteStop ? 2.5 : 1.2}" />
          <text class="bin-text" x="19" y="16">${bin.bin_code}</text>
          <text x="19" y="27" text-anchor="middle" font-size="9.5" fill="#94a3b8">${bin.image_emoji || (bin.current_used > 0 ? '📦' : '—')}</text>
        </g>
      `;
    });

    // 5. Render Autonomous Mobile Robots (AMRs)
    this.robotPositions.forEach((robot) => {
      html += `
        <g class="agv-robot" transform="translate(${robot.x}, ${robot.y})">
          <circle class="agv-pulse-ring" cx="12" cy="0" r="10" />
          <rect x="0" y="-8" width="24" height="16" rx="4" fill="#047857" stroke="#34d399" stroke-width="1.5" />
          <text x="12" y="3" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff" font-family="var(--font-mono)">${robot.id}</text>
        </g>
      `;
    });

    // 6. Render Animated Pick-Path if active
    if (this.currentRoute && this.currentRoute.coordinates_path && this.currentRoute.coordinates_path.length > 1) {
      const pathData = this.currentRoute.coordinates_path.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x + 19} ${p.y + 17}`).join(' ');
      html += `<path class="pick-path-line" d="${pathData}" />`;

      this.currentRoute.coordinates_path.forEach((p, idx) => {
        if (p.label && p.label.startsWith('Pick Stop')) {
          html += `
            <circle class="waypoint-marker" cx="${p.x + 19}" cy="${p.y + 17}" r="7" />
            <text x="${p.x + 19}" y="${p.y - 5}" text-anchor="middle" fill="#00f0ff" font-size="10.5" font-weight="800" font-family="var(--font-mono)">#${idx/2}</text>
          `;
        }
      });
    }

    svg.innerHTML = html;

    // Attach bin click handlers
    svg.querySelectorAll('.bin-node').forEach(node => {
      node.addEventListener('click', () => {
        const binId = node.getAttribute('data-bin-id');
        this.selectBin(binId);
      });
    });
  },

  selectBin(binId) {
    const bin = this.currentLayout.bins.find(b => b.id === binId);
    if (!bin) return;

    this.selectedBin = bin;
    this.render();
    this.updateInspector(bin);
  },

  updateInspector(bin) {
    const inspector = document.getElementById(this.inspectorId);
    if (!inspector) return;

    inspector.innerHTML = `
      <div class="inspector-title">
        <span>📍 Bin ${bin.bin_code}</span>
        <span class="badge ${bin.is_quarantine ? 'badge-danger' : 'badge-vip'}">${bin.zone_id.replace('ZONE_', 'Zone ')}</span>
      </div>

      <div class="bin-metric-badge">
        <span class="text-muted">Aisle / Rack / Shelf:</span>
        <strong>Aisle ${bin.aisle} • R${bin.rack} • S${bin.shelf}</strong>
      </div>

      <div class="bin-metric-badge">
        <span class="text-muted">Storage Capacity:</span>
        <strong>${bin.current_used} / ${bin.max_capacity} Units (${Math.round((bin.current_used/bin.max_capacity)*100)}%)</strong>
      </div>

      <div class="bin-metric-badge">
        <span class="text-muted">Environment:</span>
        <strong style="text-transform: capitalize;">${bin.temperature_control === 'refrigerated' ? '❄️ Cold Chain (2-8°C)' : '🌡️ Ambient'}</strong>
      </div>

      <div class="card" style="margin-top: 8px; background: var(--bg-surface); padding: 14px; border: 1px solid var(--border-medium);">
        <div style="font-size: 11px; color: var(--neon-cyan); text-transform: uppercase; font-weight: 700; margin-bottom: 6px;">Stored SKU Info</div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 28px;">${bin.image_emoji || '📦'}</span>
          <div>
            <div style="font-size: 13.5px; font-weight: 700;">${bin.primary_product_name || 'Empty Slot / Available'}</div>
            <div style="font-size: 11.5px; font-family: var(--font-mono); color: var(--text-muted);">${bin.primary_sku || 'No SKU'}</div>
          </div>
        </div>
      </div>

      <div style="display: flex; gap: 8px; margin-top: 14px;">
        <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="WarehouseMap.calculateRouteForBin('${bin.id}')">
          🚀 Route to Bin
        </button>
        <button class="btn btn-secondary btn-sm" onclick="ExceptionsView.openReportModalForBin('${bin.id}', '${bin.primary_sku || ''}')">
          ⚠️ Flag Issue
        </button>
      </div>
    `;
  },

  async calculateRouteForBin(binId) {
    try {
      const route = await API.calculatePickRoute([binId]);
      this.displayRoute(route);
      App.showToast('Optimal pick path calculated to Bin ' + binId, 'info');
    } catch (err) {
      App.showToast('Error calculating route: ' + err.message, 'danger');
    }
  },

  async displayRouteForOrder(orderId) {
    try {
      const route = await API.calculatePickRoute([], 'STATION_PACKING', orderId);
      this.displayRoute(route);
      App.showToast(`Optimized pick path generated (${route.total_distance_m}m)`, 'success');
    } catch (err) {
      App.showToast('Error calculating pick path: ' + err.message, 'danger');
    }
  },

  displayRoute(route) {
    this.currentRoute = route;
    this.render();

    const inspector = document.getElementById(this.inspectorId);
    if (!inspector) return;

    inspector.innerHTML = `
      <div class="inspector-title">
        <span>⚡ Optimized Pick Path</span>
        <span class="badge badge-vip">Dijkstra + TSP</span>
      </div>

      <div class="route-summary-box">
        <div style="font-size: 12px; font-weight: 700; color: #00f0ff;">Optimal Trajectory Summary</div>
        <div class="route-stat-grid">
          <div class="route-stat-item">Distance: <div class="route-stat-val">${route.total_distance_m} m</div></div>
          <div class="route-stat-item">Est. Time: <div class="route-stat-val">${route.estimated_time_formatted}</div></div>
          <div class="route-stat-item">Waypoints: <div class="route-stat-val">${route.ordered_bins.length} Stops</div></div>
          <div class="route-stat-item">Travel Saved: <div class="route-stat-val" style="color: var(--neon-emerald);">+${route.time_saved_percent}%</div></div>
        </div>
      </div>

      <div style="font-size: 12.5px; font-weight: 700; margin-top: 14px; margin-bottom: 6px;">Turn-by-Turn Navigation Guide:</div>
      <div class="turn-by-turn-list">
        ${route.instructions.map(step => `<div class="turn-step">${step}</div>`).join('')}
      </div>

      <button class="btn btn-secondary btn-sm" style="margin-top: 12px; width: 100%;" onclick="WarehouseMap.clearRoute()">
        ✕ Clear Route
      </button>
    `;
  },

  clearRoute() {
    this.currentRoute = null;
    this.render();
  }
};
