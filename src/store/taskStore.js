import { create } from 'zustand';

export const useTaskStore = create((set) => ({
  tasks: [],
  loading: false,
  aiInsights: [],
  
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { id: Date.now(), ...task, status: 'pending' }],
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t),
  })),
  
  setLoading: (loading) => set({ loading }),
  
  addInsight: (insight) => set((state) => ({
    aiInsights: [{ id: Date.now(), ...insight }, ...state.aiInsights.slice(0, 9)],
  })),
}));

// Mock AI task processor
export class AITaskManager {
  static async processTask(taskType, data) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const insights = {
          anomaly_detection: `🚨 Anomaly detected in ${data.metric}: ${Math.random() > 0.5 ? 'Critical' : 'Warning'} spike at ${new Date().toLocaleTimeString()}`,
          prediction: `📈 Predicted spike in ${data.metric} in the next 2 hours (confidence: ${(Math.random() * 40 + 60).toFixed(0)}%)`,
          optimization: `⚡ Optimization tip: Reduce CPU load by scaling ${data.service || 'services'} to reduce costs by ~${Math.random() * 30 + 10}%`,
          security: `🔒 Security scan complete: ${Math.random() > 0.8 ? '3 vulnerabilities found' : 'All systems secure'} in ${data.component}`,
        };
        resolve(insights[taskType] || `✅ Task ${taskType} completed for ${data.metric || 'system'}`);
      }, 1500 + Math.random() * 2000);
    });
  }
  
  static async streamInsights() {
    const insights = [
      { type: 'performance', title: 'High Memory Usage', desc: 'Service-A consuming 85% memory' },
      { type: 'security', title: 'Failed Auth Attempts', desc: '42 failed logins detected' },
      { type: 'optimization', title: 'Cost Saving Opportunity', desc: 'Scale down inactive instances' },
      { type: 'anomaly', title: 'Network Latency Spike', desc: 'Avg response time +50ms' },
    ];
    return insights.sort(() => Math.random() - 0.5).slice(0, 3);
  }
}
