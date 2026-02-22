'use client';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { updateProfile } from '@/lib/api';

export default function Navbar() {
  const { user, setUser, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const handleUpdateProfile = async () => {
    setSaving(true);
    try {
      const res = await updateProfile({ name });
      setUser(res.data);
      setShowProfile(false);
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <nav className="bg-[#0d1117] border-b border-[#1e2329] px-6 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-[#f0b90b] text-lg font-bold">⚡ PRIMETRADE</span>
              <span className="text-xs bg-[#f0b90b]/20 text-[#f0b90b] px-2 py-0.5 rounded">AI</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              {['Markets', 'Signals', 'Watchlist'].map(item => (
                <button key={item} className="text-[#848e9c] hover:text-white px-3 py-1.5 rounded text-sm transition">
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-[#1e2329] rounded-lg px-3 py-1.5">
              <div className="w-2 h-2 bg-[#0ecb81] rounded-full animate-pulse"></div>
              <span className="text-[#0ecb81] text-xs font-medium">LIVE</span>
            </div>
            <button
              onClick={() => setShowProfile(true)}
              className="flex items-center gap-2 bg-[#1e2329] hover:bg-[#2b3139] rounded-lg px-3 py-2 transition"
            >
              <div className="w-6 h-6 rounded-full bg-[#f0b90b] flex items-center justify-center text-black text-xs font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-white text-sm hidden md:block">{user?.name}</span>
            </button>
            <button
              onClick={logout}
              className="bg-[#f6465d]/10 hover:bg-[#f6465d]/20 text-[#f6465d] px-3 py-2 rounded-lg text-sm transition border border-[#f6465d]/20"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1e2329] border border-[#2b3139] rounded-xl p-6 w-full max-w-md">
            <h2 className="text-white font-bold text-lg mb-4">Edit Profile</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-[#f0b90b] flex items-center justify-center text-black text-2xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-white font-semibold">{user?.name}</p>
                <p className="text-[#848e9c] text-sm">{user?.email}</p>
              </div>
            </div>
            <div className="mb-4">
              <label className="text-[#848e9c] text-sm mb-2 block">Full Name</label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-[#0b0e11] border border-[#2b3139] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#f0b90b]"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowProfile(false)} className="flex-1 bg-[#2b3139] text-white py-2 rounded-lg text-sm">Cancel</button>
              <button onClick={handleUpdateProfile} disabled={saving} className="flex-1 bg-[#f0b90b] text-black font-bold py-2 rounded-lg text-sm disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}