const Watchlist = require('../models/Watchlist');

// Get watchlist
exports.getWatchlist = async (req, res) => {
  try {
    const items = await Watchlist.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add to watchlist
exports.addToWatchlist = async (req, res) => {
  try {
    const { coinId, coinName, symbol } = req.body;
    const exists = await Watchlist.findOne({ user: req.user.id, coinId });
    if (exists) return res.status(400).json({ message: 'Already in watchlist' });
    const item = await Watchlist.create({ user: req.user.id, coinId, coinName, symbol });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove from watchlist
exports.removeFromWatchlist = async (req, res) => {
  try {
    await Watchlist.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Removed from watchlist' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};