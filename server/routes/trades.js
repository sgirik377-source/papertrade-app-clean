const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Trade = require('../models/Trade');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

// @POST /api/trades/buy
router.post('/buy', protect, async (req, res) => {
  try {
    const { symbol, quantity, price } = req.body;

    if (!symbol || !quantity || !price) {
      return res.status(400).json({ success: false, message: 'Symbol, quantity and price required' });
    }

    const total = quantity * price;
    const user = await User.findById(req.user._id);

    if (user.balance < total) {
      return res.status(400).json({ success: false, message: 'Insufficient balance' });
    }

    // Deduct balance
    user.balance -= total;
    await user.save();

    // Create trade
    const trade = await Trade.create({
      user: req.user._id,
      symbol: symbol.toUpperCase(),
      type: 'BUY',
      quantity,
      price,
      total,
      status: 'OPEN'
    });

    // Update portfolio
    let portfolio = await Portfolio.findOne({ user: req.user._id });
    if (!portfolio) portfolio = await Portfolio.create({ user: req.user._id, holdings: [] });

    const holdingIndex = portfolio.holdings.findIndex(h => h.symbol === symbol.toUpperCase());
    if (holdingIndex >= 0) {
      const existing = portfolio.holdings[holdingIndex];
      const newQty = existing.quantity + quantity;
      existing.avgBuyPrice = (existing.totalInvested + total) / newQty;
      existing.totalInvested += total;
      existing.quantity = newQty;
    } else {
      portfolio.holdings.push({
        symbol: symbol.toUpperCase(),
        quantity,
        avgBuyPrice: price,
        totalInvested: total
      });
    }
    portfolio.updatedAt = Date.now();
    await portfolio.save();

    res.status(201).json({ success: true, trade, newBalance: user.balance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @POST /api/trades/sell
router.post('/sell', protect, async (req, res) => {
  try {
    const { symbol, quantity, price } = req.body;
    const total = quantity * price;

    const portfolio = await Portfolio.findOne({ user: req.user._id });
    if (!portfolio) return res.status(400).json({ success: false, message: 'No portfolio found' });

    const holdingIndex = portfolio.holdings.findIndex(h => h.symbol === symbol.toUpperCase());
    if (holdingIndex < 0) {
      return res.status(400).json({ success: false, message: 'You do not hold this asset' });
    }

    const holding = portfolio.holdings[holdingIndex];
    if (holding.quantity < quantity) {
      return res.status(400).json({ success: false, message: 'Insufficient holdings' });
    }

    const pnl = (price - holding.avgBuyPrice) * quantity;

    // Update balance
    const user = await User.findById(req.user._id);
    user.balance += total;
    await user.save();

    // Update portfolio
    holding.quantity -= quantity;
    holding.totalInvested -= holding.avgBuyPrice * quantity;
    if (holding.quantity <= 0.000001) {
      portfolio.holdings.splice(holdingIndex, 1);
    }
    portfolio.totalRealizedPnl += pnl;
    portfolio.updatedAt = Date.now();
    await portfolio.save();

    const trade = await Trade.create({
      user: req.user._id,
      symbol: symbol.toUpperCase(),
      type: 'SELL',
      quantity,
      price,
      total,
      status: 'CLOSED',
      pnl,
      closedAt: Date.now()
    });

    res.status(201).json({ success: true, trade, pnl, newBalance: user.balance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/trades/history
router.get('/history', protect, async (req, res) => {
  try {
    const trades = await Trade.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, trades });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
