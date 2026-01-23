import React, { useState } from 'react'

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('admin@gmail.com')
  const [password, setPassword] = useState('admin')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    // Simple validation
    if (email === 'admin@gmail.com' && password === 'admin') {
      onLogin({
        email: email,
        name: 'Admin User',
        role: 'Administrator',
      })
    } else {
      setError('Invalid email or password. Use admin@gmail.com / admin')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light-bg via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              A
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-title-text">ARGUS</h1>
              <p className="text-sm text-grey">Enterprise Monitoring & Compliance</p>
            </div>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-title-text mb-2">Welcome Back</h2>
          <p className="text-sm text-content-text mb-8">Sign in to your account to access the dashboard</p>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gmail.com"
                className="w-full px-4 py-3 bg-light-bg border border-gray-200 rounded-lg text-title-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-light-bg border border-gray-200 rounded-lg text-title-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <div className="text-xs text-grey mt-1">Demo: admin@gmail.com / admin</div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-error rounded-lg text-sm text-error flex items-center gap-2">
                <span>⚠️</span>
                {error}
              </div>
            )}

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 accent-primary" />
                <span className="text-content-text">Remember me</span>
              </label>
              <a href="#" className="text-primary hover:text-primary-dark font-medium transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-content-text">
            Demo credentials available •{' '}
            <span className="font-mono text-xs bg-light-grey px-2 py-1 rounded">admin@gmail.com</span>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-3 gap-4">
          {[
            { icon: '🔒', title: 'Secure', desc: 'Enterprise-grade security' },
            { icon: '⚡', title: 'Fast', desc: 'Real-time monitoring' },
            { icon: '📊', title: 'Insights', desc: 'AI-powered analytics' },
          ].map((feature, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl mb-2">{feature.icon}</div>
              <div className="text-sm font-semibold text-title-text">{feature.title}</div>
              <div className="text-xs text-grey">{feature.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
