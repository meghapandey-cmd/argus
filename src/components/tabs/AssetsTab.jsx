import React from 'react'

export default function AssetsTab() {
  const assets = [
    { id: 1, name: 'Production-Server-A', type: 'EC2', status: 'running', cpu: 42, memory: 68, icon: '🖥️' },
    { id: 2, name: 'Production-Server-B', type: 'EC2', status: 'running', cpu: 38, memory: 55, icon: '🖥️' },
    { id: 3, name: 'Database-Primary', type: 'RDS', status: 'running', cpu: 25, memory: 72, icon: '🗄️' },
    { id: 4, name: 'Cache-Redis', type: 'ElastiCache', status: 'running', cpu: 15, memory: 45, icon: '⚡' },
    { id: 5, name: 'Load-Balancer', type: 'ELB', status: 'running', cpu: 5, memory: 20, icon: '⚖️' },
    { id: 6, name: 'Backup-Storage', type: 'S3', status: 'active', cpu: 0, memory: 0, icon: '📦' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Assets & Infrastructure</h1>
        <p className="text-gray-400">Inventory of all cloud resources and services</p>
      </div>

      {/* Asset Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">🖥️</div>
          <div className="text-sm text-gray-400">Servers</div>
          <div className="text-2xl font-bold text-accent-blue">2</div>
        </div>
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">🗄️</div>
          <div className="text-sm text-gray-400">Databases</div>
          <div className="text-2xl font-bold text-accent-cyan">1</div>
        </div>
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">⚡</div>
          <div className="text-sm text-gray-400">Cache</div>
          <div className="text-2xl font-bold text-yellow-400">1</div>
        </div>
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">⚖️</div>
          <div className="text-sm text-gray-400">Load Balancers</div>
          <div className="text-2xl font-bold text-accent-green">1</div>
        </div>
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">📦</div>
          <div className="text-sm text-gray-400">Storage</div>
          <div className="text-2xl font-bold text-purple-400">1</div>
        </div>
        <div className="bg-dark-panel border border-dark-border rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">✅</div>
          <div className="text-sm text-gray-400">Healthy</div>
          <div className="text-2xl font-bold text-green-400">6/6</div>
        </div>
      </div>

      {/* Asset List */}
      <div className="bg-dark-panel border border-dark-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">Asset Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">CPU</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">Memory</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(asset => (
                <tr key={asset.id} className="border-b border-dark-border/50 hover:bg-dark-bg/50 transition-colors">
                  <td className="px-6 py-4 text-sm flex items-center gap-3">
                    <span className="text-lg">{asset.icon}</span>
                    {asset.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{asset.type}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-900/30 text-green-400">
                      ✓ {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-800 rounded-full h-2">
                        <div className="bg-accent-blue h-2 rounded-full" style={{ width: `${asset.cpu}%` }}></div>
                      </div>
                      <span className="text-xs text-gray-400">{asset.cpu}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-800 rounded-full h-2">
                        <div className="bg-accent-cyan h-2 rounded-full" style={{ width: `${asset.memory}%` }}></div>
                      </div>
                      <span className="text-xs text-gray-400">{asset.memory}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-accent-blue hover:text-blue-300 text-xs font-medium">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
