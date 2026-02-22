const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coinId: { type: String, required: true },
  coinName: { type: String, required: true },
  symbol: { type: String, required: true },
  addedAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);