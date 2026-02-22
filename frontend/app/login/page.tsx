'use client';
import { useState } from 'react';
import { login } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login(form);
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0e11] flex">
      
      {/* Left side - branding */}
      <div className="hidden lg:flex w-[55%] bg-[#0d1117] border-r border-[#1e2329] flex-col p-16 justify-between">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <span className="text-[#f0b90b] text-2xl">⚡</span>
            <span className="text-white text-xl font-bold tracking-widest uppercase">Primetrade</span>
            <span className="text-[10px] bg-[#f0b90b] text-black px-2 py-0.5 rounded font-bold">AI</span>
          </div>
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            The smartest way<br/>to track crypto
          </h1>
          <p className="text-[#848e9c] text-lg leading-relaxed max-w-md">
            AI-powered signals, real-time prices, and your personal watchlist — all in one place.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Signal Accuracy', value: '87%' },
            { label: 'Active Traders', value: '2.4M+' },
            { label: 'Coins Tracked', value: '500+' },
            { label: 'Uptime', value: '99.9%' },
          ].map(s => (
            <div key={s.label} className="border border-[#2b3139] rounded-xl p-5 bg-[#0b0e11]">
              <div className="text-[#f0b90b] text-2xl font-bold mb-1">{s.value}</div>
              <div className="text-[#848e9c] text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <span className="text-[#f0b90b]">⚡</span>
            <span className="text-white font-bold tracking-widest uppercase">Primetrade</span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-1">Sign In</h2>
          <p className="text-[#848e9c] text-sm mb-8">Welcome back, trader</p>

          {error && (
            <div className="bg-[#f6465d]/10 border border-[#f6465d]/40 text-[#f6465d] rounded-lg p-3 mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[#848e9c] text-xs uppercase tracking-wider mb-2 block">Email</label>
              <input
                type="email" required value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#1e2329] border border-[#2b3139] rounded-lg px-4 py-3.5 text-white text-sm placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b]"
                placeholder="trader@email.com"
              />
            </div>
            <div>
              <label className="text-[#848e9c] text-xs uppercase tracking-wider mb-2 block">Password</label>
              <input
                type="password" required value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full bg-[#1e2329] border border-[#2b3139] rounded-lg px-4 py-3.5 text-white text-sm placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b]"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-[#f0b90b] hover:bg-[#d9a60a] text-black font-bold py-3.5 rounded-lg transition text-sm tracking-wide disabled:opacity-50"
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </button>
          </form>

          <p className="text-[#848e9c] text-center mt-8 text-sm">
            New to Primetrade?{' '}
            <Link href="/register" className="text-[#f0b90b] hover:underline font-semibold">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}