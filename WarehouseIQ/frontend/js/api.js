/**
 * WarehouseIQ API Client Wrapper
 * Communicates with Flask backend REST endpoints and handles SSE streams.
 */

const API = {
  baseUrl: window.location.origin,

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };

    try {
      const response = await fetch(url, { ...options, headers });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API Error on ${endpoint}:`, error);
      throw error;
    }
  },

  // Dashboard & Stats
  getDashboardStats() {
    return this.request('/api/dashboard/stats');
  },

  // 2D Warehouse Map & Routing
  getWarehouseMap() {
    return this.request('/api/warehouse/map');
  },

  calculatePickRoute(binIds, startNode = 'STATION_PACKING', orderId = null) {
    return this.request('/api/warehouse/pick-route', {
      method: 'POST',
      body: JSON.stringify({ bin_ids: binIds, start_node: startNode, order_id: orderId })
    });
  },

  // Orders
  getOrders(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/api/orders?${params.toString()}`);
  },

  getOrderDetails(orderId) {
    return this.request(`/api/orders/${orderId}`);
  },

  createOrder(orderData) {
    return this.request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  },

  allocateOrder(orderId) {
    return this.request(`/api/orders/${orderId}/allocate`, {
      method: 'POST'
    });
  },

  advanceOrderStatus(orderId, targetStatus = null) {
    return this.request(`/api/orders/${orderId}/advance-status`, {
      method: 'POST',
      body: JSON.stringify({ target_status: targetStatus })
    });
  },

  // Picker & Packing
  getPickerTasks() {
    return this.request('/api/picker/active-tasks');
  },

  weighBox(orderId) {
    return this.request('/api/packer/weigh-box', {
      method: 'POST',
      body: JSON.stringify({ order_id: orderId })
    });
  },

  // Exceptions & Resolution
  getExceptions() {
    return this.request('/api/exceptions');
  },

  reportException(exceptionData) {
    return this.request('/api/exceptions/report', {
      method: 'POST',
      body: JSON.stringify(exceptionData)
    });
  },

  resolveException(exceptionId) {
    return this.request(`/api/exceptions/${exceptionId}/resolve`, {
      method: 'POST'
    });
  },

  // Inventory & Purchase Orders
  getInventorySummary() {
    return this.request('/api/inventory/summary');
  },

  getPurchaseOrders() {
    return this.request('/api/purchase-orders');
  },

  createPurchaseOrder(poData) {
    return this.request('/api/purchase-orders', {
      method: 'POST',
      body: JSON.stringify(poData)
    });
  },

  receivePurchaseOrder(poId) {
    return this.request(`/api/purchase-orders/${poId}/receive`, {
      method: 'POST'
    });
  },

  // Decision Intelligence & Scenarios
  getScenarios() {
    return this.request('/api/scenarios');
  },

  runScenario(scenarioId) {
    return this.request(`/api/scenarios/${scenarioId}/run`, {
      method: 'POST'
    });
  },

  executeResolution(resolutionPayload) {
    return this.request('/api/scenarios/execute-resolution', {
      method: 'POST',
      body: JSON.stringify(resolutionPayload)
    });
  },

  injectChaos() {
    return this.request('/api/simulation/chaos', {
      method: 'POST'
    });
  },

  getActivityLogs(limit = 25) {
    return this.request(`/api/logs?limit=${limit}`);
  }
};
