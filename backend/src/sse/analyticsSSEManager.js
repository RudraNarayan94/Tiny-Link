class AnalyticsSSEManager {
  constructor() {
    this.clients = new Map();
  }

  addClient(shortCode, res) {
    if (!this.clients.has(shortCode)) {
      this.clients.set(shortCode, new Set());
    }
    this.clients.get(shortCode).add(res);
  }

  removeClient(shortCode, res) {
    const connections = this.clients.get(shortCode);
    if (!connections) return;
    connections.delete(res);
    if (connections.size === 0) {
      this.clients.delete(shortCode);
    }
  }

  broadcast(shortCode, analytics) {
    const connections = this.clients.get(shortCode);
    if (!connections) return;
    const payload = `data: ${JSON.stringify(analytics)}\n\n`;
    connections.forEach((client) => {
      client.write(payload);
    });
  }
}

export default new AnalyticsSSEManager();