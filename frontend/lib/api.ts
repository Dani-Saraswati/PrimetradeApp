import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Auth
export const register = (data: any) => API.post('/auth/register', data);
export const login = (data: any) => API.post('/auth/login', data);
export const getProfile = () => API.get('/auth/profile');
export const updateProfile = (data: any) => API.put('/auth/profile', data);

// Watchlist
export const getWatchlist = () => API.get('/watchlist');
export const addToWatchlist = (data: any) => API.post('/watchlist', data);
export const removeFromWatchlist = (id: string) => API.delete(`/watchlist/${id}`);

// CoinGecko - Free crypto API
export const getTopCoins = () =>
  axios.get('https://api.coingecko.com/api/v3/coins/markets', {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: 20,
      page: 1,
      sparkline: true,
      price_change_percentage: '24h',
    },
  });

export const searchCoins = (query: string) =>
  axios.get(`https://api.coingecko.com/api/v3/search?query=${query}`);