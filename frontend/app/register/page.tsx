'use client';
import { useState } from 'react';
import { register } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    setError('');
    try {
      const res = await register(form);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0e11] flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#0d1117] p-12 border-r border-[#1e2329]">
        <div className="flex items-center gap-2">
          <span className="text-[#f0b90b] text-2xl font-bold">⚡ PRIMETRADE</span>
          <span className="text-xs bg-[#f0b90b]/20 text-[#f0b90b] px-2 py-0.5 rounded">AI</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Join thousands of<br />
            <span className="text-[#f0b90b]">smart traders</span> today
          </h1>
          <p className="text-[#848e9c] text-lg">Get AI-powered signals, live prices, and your personal watchlist.</p>
          <div className="mt-8 space-y-3">
            {['Real-time crypto prices', 'AI Buy/Sell signals', 'Personal watchlist', 'Secure JWT authentication'].map(f => (
              <div key={f} className="flex items-center gap-3 text-[#848e9c]">
                <span className="text-[#0ecb81]">✓</span> {f}
              </div>
            ))}
          </div>
        </div>
        <p className="text-[#848e9c] text-sm">© 2024 Primetrade.ai. All rights reserved.</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-[#848e9c] mb-8">Start your trading journey today</p>

          {error && (
            <div className="bg-[#f6465d]/10 border border-[#f6465d]/30 text-[#f6465d] rounded-lg p-3 mb-6 text-sm">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[#848e9c] text-sm mb-2 block">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#1e2329] border border-[#2b3139] rounded-lg px-4 py-3 text-white placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b] transition"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="text-[#848e9c] text-sm mb-2 block">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#1e2329] border border-[#2b3139] rounded-lg px-4 py-3 text-white placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b] transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-[#848e9c] text-sm mb-2 block">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-[#1e2329] border border-[#2b3139] rounded-lg px-4 py-3 text-white placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b] transition"
                placeholder="Min 6 characters"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#f0b90b] hover:bg-[#f0b90b]/90 text-black font-bold py-3 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-[#848e9c] text-center mt-6 text-sm">
            Already have an account?{' '}
            <Link href="/login" className="text-[#f0b90b] hover:underline font-semibold">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}