'use client';
import { addToWatchlist, removeFromWatchlist } from '@/lib/api';

interface Props {
  coin: any;
  watchlist: any[];
  onWatchlistChange: () => void;
  isSelected?: boolean;
}

const getSignal = (change: number) => {
  if (change > 3) return { label: 'STRONG BUY', color: 'text-[#0ecb81] bg-[#0ecb81]/10 border-[#0ecb81]/30' };
  if (change > 0) return { label: 'BUY', color: 'text-[#0ecb81] bg-[#0ecb81]/10 border-[#0ecb81]/20' };
  if (change > -3) return { label: 'HOLD', color: 'text-[#f0b90b] bg-[#f0b90b]/10 border-[#f0b90b]/30' };
  return { label: 'SELL', color: 'text-[#f6465d] bg-[#f6465d]/10 border-[#f6465d]/30' };
};

export default function CryptoCard({ coin, watchlist, onWatchlistChange, isSelected }: Props) {
  const change = coin.price_change_percentage_24h;
  const signal = getSignal(change);
  const isWatched = watchlist.some(w => w.coinId === coin.id);
  const watchlistItem = watchlist.find(w => w.coinId === coin.id);
  const isPositive = change >= 0;

  const toggleWatchlist = async (e: any) => {
    e.stopPropagation();
    try {
      if (isWatched) {
        await removeFromWatchlist(watchlistItem._id);
      } else {
        await addToWatchlist({ coinId: coin.id, coinName: coin.name, symbol: coin.symbol });
      }
      onWatchlistChange();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={`bg-[#1e2329] border rounded-lg p-4 hover:bg-[#2b3139] transition cursor-pointer ${isSelected ? 'border-[#f0b90b]/50' : 'border-[#2b3139] hover:border-[#474d57]'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src={coin.image} alt={coin.name} className="w-7 h-7 rounded-full" />
          <div>
            <p className="text-white font-semibold text-sm">{coin.symbol.toUpperCase()}</p>
            <p className="text-[#848e9c] text-xs">{coin.name}</p>
          </div>
        </div>
        <button onClick={toggleWatchlist} className={`text-sm transition ${isWatched ? 'text-[#f0b90b]' : 'text-[#474d57] hover:text-[#848e9c]'}`}>
          {isWatched ? '★' : '☆'}
        </button>
      </div>

      <div className="mb-3">
        <p className="text-white font-bold text-lg">${coin.current_price.toLocaleString()}</p>
        <div className="flex items-center gap-1 mt-0.5">
          <span className={`text-xs font-semibold ${isPositive ? 'text-[#0ecb81]' : 'text-[#f6465d]'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%
          </span>
          <span className="text-[#474d57] text-xs">24h</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#2b3139]">
        <div>
          <p className="text-[#474d57] text-xs">Vol 24h</p>
          <p className="text-[#848e9c] text-xs">${(coin.total_volume / 1e9).toFixed(2)}B</p>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded border ${signal.color}`}>
          {signal.label}
        </span>
      </div>
    </div>
  );
}