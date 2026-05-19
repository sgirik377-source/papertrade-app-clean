const express = require('express');
const router = express.Router();
const https = require('https');

const fetchBinancePrice = (symbol) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.binance.com',
      path: `/api/v3/ticker/24hr?symbol=${symbol}`,
      method: 'GET'
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error('Parse error')); }
      });
    });
    req.on('error', reject);
    req.end();
  });
};

// @GET /api/prices/:symbol
router.get('/:symbol', async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const data = await fetchBinancePrice(symbol);
    if (data.code) return res.status(400).json({ success: false, message: data.msg });
    res.json({
      success: true,
      price: {
        symbol: data.symbol,
        price: parseFloat(data.lastPrice),
        change: parseFloat(data.priceChange),
        changePercent: parseFloat(data.priceChangePercent),
        high: parseFloat(data.highPrice),
        low: parseFloat(data.lowPrice),
        volume: parseFloat(data.volume)
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// @GET /api/prices  (watchlist)
router.get('/', async (req, res) => {
  try {
    const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'ADAUSDT', 'XRPUSDT'];
    const results = await Promise.allSettled(symbols.map(s => fetchBinancePrice(s)));
    const prices = results
      .filter(r => r.status === 'fulfilled' && !r.value.code)
      .map(r => ({
        symbol: r.value.symbol,
        price: parseFloat(r.value.lastPrice),
        change: parseFloat(r.value.priceChange),
        changePercent: parseFloat(r.value.priceChangePercent),
        high: parseFloat(r.value.highPrice),
        low: parseFloat(r.value.lowPrice),
        volume: parseFloat(r.value.volume)
      }));
    res.json({ success: true, prices });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
