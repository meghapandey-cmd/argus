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
        <h1 className="text-3xl font-bold text-title-text mb-2">Assets & Infrastructure</h1>
        <p className="text-content-text">Inventory of all cloud resources and services</p>
      </div>

      {/* Asset Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">🖥️</div>
          <div className="text-sm text-content-text">Servers</div>
          <div className="text-2xl font-bold text-primary">2</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">🗄️</div>
          <div className="text-sm text-content-text">Databases</div>
          <div className="text-2xl font-bold text-primary-light">1</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">⚡</div>
          <div className="text-sm text-content-text">Cache</div>
          <div className="text-2xl font-bold text-warning">1</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">⚖️</div>
          <div className="text-sm text-content-text">Load Balancers</div>
          <div className="text-2xl font-bold text-success">1</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">📦</div>
          <div className="text-sm text-content-text">Storage</div>
          <div className="text-2xl font-bold text-purple-600">1</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:shadow-md transition-all">
          <div className="text-3xl mb-2">✅</div>
          <div className="text-sm text-content-text">Healthy</div>
          <div className="text-2xl font-bold text-success">6/6</div>
        </div>
      </div>

      {/* Asset List */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-light-grey">
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">Asset Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">CPU</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">Memory</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-title-text">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(asset => (
                <tr key={asset.id} className="border-b border-gray-200 hover:bg-light-grey transition-colors">
                  <td className="px-6 py-4 text-sm flex items-center gap-3 text-title-text">
                    <span className="text-lg">{asset.icon}</span>
                    {asset.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-content-text">{asset.type}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-success">
                      ✓ {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-light-grey rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${asset.cpu}%` }}></div>
                      </div>
                      <span className="text-xs text-content-text">{asset.cpu}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-light-grey rounded-full h-2">
                        <div className="bg-primary-light h-2 rounded-full" style={{ width: `${asset.memory}%` }}></div>
                      </div>
                      <span className="text-xs text-content-text">{asset.memory}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-primary hover:text-primary-dark text-xs font-medium">View</button>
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
