/**
 * Storage — Interview Radar AI
 * LocalStorage-based persistence for assessment history
 */
const Storage = {
  KEY: 'interview_radar_history',

  saveResult(result) {
    const history = this.getHistory();
    history.push({ ...result, id: Date.now().toString() });
    localStorage.setItem(this.KEY, JSON.stringify(history));
  },

  getHistory() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch { return []; }
  },

  clearHistory() {
    localStorage.removeItem(this.KEY);
  },

  getLatest() {
    const h = this.getHistory();
    return h.length > 0 ? h[h.length - 1] : null;
  }
};
window.Storage = Storage;
