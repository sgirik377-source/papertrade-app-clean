const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

// @GET /api/portfolio
router.get('/', protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });
    const user = await User.findById(req.user._id);

    if (!portfolio) {
      return res.json({ success: true, portfolio: { holdings: [], totalRealizedPnl: 0 }, balance: user.balance });
    }

    res.json({ success: true, portfolio, balance: user.balance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/portfolio/summary
router.get('/summary', protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user._id });
    const user = await User.findById(req.user._id);

    const totalInvested = portfolio
      ? portfolio.holdings.reduce((sum, h) => sum + h.totalInvested, 0)
      : 0;

    res.json({
      success: true,
      summary: {
        cashBalance: user.balance,
        totalInvested,
        totalRealizedPnl: portfolio ? portfolio.totalRealizedPnl : 0,
        holdingsCount: portfolio ? portfolio.holdings.length : 0
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
