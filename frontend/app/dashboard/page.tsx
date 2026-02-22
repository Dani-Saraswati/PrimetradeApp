'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getTopCoins, getWatchlist } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import CryptoCard from '@/components/CryptoCard';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [coins, setCoins] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('market');
  const [coinsLoading, setCoinsLoading] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!loading && !user) {
      const token = localStorage.getItem('token');
      if (!token) router.push('/login');
    }
  }, [user, loading]);

  useEffect(() => {
    if (user) {
      loadCoins();
      loadWatchlist();
    }
  }, [user]);

  const loadCoins = async () => {
    try {
      setCoinsLoading(true);
      const res = await getTopCoins();
      setCoins(res.data);
      setSelectedCoin(res.data[0]);
    } catch (err) {
      console.log(err);
    } finally {
      setCoinsLoading(false);
    }
  };

  const loadWatchlist = async () => {
    try {
      const res = await getWatchlist();
      setWatchlist(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const chartData = selectedCoin?.sparkline_in_7d?.price?.map((price: number, i: number) => ({
    time: i,
    price: parseFloat(price.toFixed(2)),
  })) || [];

  const isPositive = selectedCoin?.price_change_percentage_24h >= 0;

  const filteredCoins = coins.filter(coin => {
    const matchSearch = coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase());
    if (statusFilter === 'gainers') return matchSearch && coin.price_change_percentage_24h > 0;
    if (statusFilter === 'losers') return matchSearch && coin.price_change_percentage_24h < 0;
    return matchSearch;
  });

  const displayCoins = activeTab === 'watchlist'
    ? filteredCoins.filter(c => watchlist.some(w => w.coinId === c.id))
    : filteredCoins;

  if (loading) return (
    <div className="min-h-screen bg-[#0b0e11] flex items-center justify-center">
      <div className="text-center">
        <div className="text-[#f0b90b] text-3xl font-bold mb-2">⚡ PRIMETRADE</div>
        <div className="text-[#848e9c] animate-pulse">Loading market data...</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b0e11]">
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 md:p-6">

        {/* Top Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Total Coins', value: coins.length, icon: '🪙', color: 'text-white' },
            { label: '24h Gainers', value: coins.filter(c => c.price_change_percentage_24h > 0).length, icon: '📈', color: 'text-[#0ecb81]' },
            { label: '24h Losers', value: coins.filter(c => c.price_change_percentage_24h < 0).length, icon: '📉', color: 'text-[#f6465d]' },
            { label: 'Watchlist', value: watchlist.length, icon: '★', color: 'text-[#f0b90b]' },
          ].map(stat => (
            <div key={stat.label} className="bg-[#1e2329] border border-[#2b3139] rounded-lg p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#848e9c] text-xs">{stat.label}</span>
                <span className="text-lg">{stat.icon}</span>
              </div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Chart Panel */}
          <div className="lg:col-span-2">
            {selectedCoin && (
              <div className="bg-[#1e2329] border border-[#2b3139] rounded-lg p-5 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img src={selectedCoin.image} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-white font-bold text-xl">{selectedCoin.name}</h2>
                        <span className="text-[#848e9c] text-sm uppercase">{selectedCoin.symbol}</span>
                      </div>
                      <p className="text-white font-bold text-2xl">${selectedCoin.current_price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold ${isPositive ? 'text-[#0ecb81]' : 'text-[#f6465d]'}`}>
                      {isPositive ? '▲' : '▼'} {Math.abs(selectedCoin.price_change_percentage_24h).toFixed(2)}%
                    </span>
                    <p className="text-[#848e9c] text-xs mt-1">24h Change</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-[#0b0e11] rounded-lg">
                  <div>
                    <p className="text-[#848e9c] text-xs">Market Cap</p>
                    <p className="text-white text-sm font-semibold">${(selectedCoin.market_cap / 1e9).toFixed(2)}B</p>
                  </div>
                  <div>
                    <p className="text-[#848e9c] text-xs">Volume 24h</p>
                    <p className="text-white text-sm font-semibold">${(selectedCoin.total_volume / 1e9).toFixed(2)}B</p>
                  </div>
                  <div>
                    <p className="text-[#848e9c] text-xs">Rank</p>
                    <p className="text-white text-sm font-semibold">#{selectedCoin.market_cap_rank}</p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isPositive ? '#0ecb81' : '#f6465d'} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={isPositive ? '#0ecb81' : '#f6465d'} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" hide />
                    <YAxis domain={['auto', 'auto']} hide />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e2329', border: '1px solid #2b3139', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                      formatter={(val: any) => [`$${val.toLocaleString()}`, 'Price']}
                    />
                    <Area type="monotone" dataKey="price" stroke={isPositive ? '#0ecb81' : '#f6465d'} fill="url(#colorPrice)" dot={false} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
                <p className="text-[#474d57] text-xs text-center mt-2">7-day price chart</p>
              </div>
            )}
          </div>

          {/* Right Panel - Top Movers */}
          <div className="bg-[#1e2329] border border-[#2b3139] rounded-lg p-4">
            <h3 className="text-white font-semibold mb-4 text-sm">🔥 Top Movers</h3>
            <div className="space-y-3">
              {coins
                .slice()
                .sort((a, b) => Math.abs(b.price_change_percentage_24h) - Math.abs(a.price_change_percentage_24h))
                .slice(0, 6)
                .map(coin => (
                  <div key={coin.id} onClick={() => setSelectedCoin(coin)} className="flex items-center justify-between cursor-pointer hover:bg-[#2b3139] p-2 rounded-lg transition">
                    <div className="flex items-center gap-2">
                      <img src={coin.image} className="w-6 h-6 rounded-full" />
                      <div>
                        <p className="text-white text-sm font-semibold">{coin.symbol.toUpperCase()}</p>
                        <p className="text-[#848e9c] text-xs">${coin.current_price.toLocaleString()}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-bold ${coin.price_change_percentage_24h >= 0 ? 'text-[#0ecb81]' : 'text-[#f6465d]'}`}>
                      {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Market Table */}
        <div className="bg-[#1e2329] border border-[#2b3139] rounded-lg mt-6">
          {/* Table Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-4 border-b border-[#2b3139] gap-3">
            <div className="flex items-center gap-2">
              {['market', 'watchlist'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded text-sm font-semibold capitalize transition ${activeTab === tab ? 'bg-[#f0b90b] text-black' : 'text-[#848e9c] hover:text-white'}`}
                >
                  {tab === 'market' ? '📊 Market' : `★ Watchlist (${watchlist.length})`}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search coin..."
                className="bg-[#0b0e11] border border-[#2b3139] rounded-lg px-3 py-1.5 text-white placeholder-[#474d57] focus:outline-none focus:border-[#f0b90b] text-sm w-40"
              />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="bg-[#0b0e11] border border-[#2b3139] rounded-lg px-3 py-1.5 text-white focus:outline-none text-sm"
              >
                <option value="all">All</option>
                <option value="gainers">Gainers</option>
                <option value="losers">Losers</option>
              </select>
            </div>
          </div>

          {/* Coins Grid */}
          <div className="p-4">
            {coinsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-[#2b3139] rounded-lg p-4 animate-pulse h-32" />
                ))}
              </div>
            ) : displayCoins.length === 0 ? (
              <div className="text-center py-16 text-[#474d57]">
                <div className="text-4xl mb-3">🔍</div>
                <p>{activeTab === 'watchlist' ? 'No coins in watchlist. Click ☆ to add!' : 'No coins found'}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {displayCoins.map(coin => (
                  <div key={coin.id} onClick={() => setSelectedCoin(coin)}>
                    <CryptoCard coin={coin} watchlist={watchlist} onWatchlistChange={loadWatchlist} isSelected={selectedCoin?.id === coin.id} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
