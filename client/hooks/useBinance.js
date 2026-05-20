import { useEffect, useRef, useState, useCallback } from 'react';

export const useBinancePrice = (symbol = 'btcusdt') => {
  const [price, setPrice] = useState(null);
  const [prevPrice, setPrevPrice] = useState(null);
  const [ticker, setTicker] = useState(null);
  const wsRef = useRef(null);
  const reconnectTimer = useRef(null);

  const connect = useCallback(() => {
    const sym = (symbol || '').toLowerCase();
    wsRef.current = new WebSocket(`wss://stream.binance.com:9443/ws/${sym}@ticker`);

    wsRef.current.onmessage = (e) => {
      const data = JSON.parse(e.data);
      const newPrice = parseFloat(data.c);
      setPrice(prev => { setPrevPrice(prev); return newPrice; });
      setTicker({
        price: newPrice,
        change: parseFloat(data.P),
        changeAmt: parseFloat(data.p),
        high: parseFloat(data.h),
        low: parseFloat(data.l),
        volume: parseFloat(data.v),
        symbol: data.s
      });
    };

    wsRef.current.onclose = () => {
      reconnectTimer.current = setTimeout(connect, 3000);
    };

    wsRef.current.onerror = () => {
      wsRef.current?.close();
    };
  }, [symbol]);

  useEffect(() => {
    connect();
    return () => {
      clearTimeout(reconnectTimer.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return { price, prevPrice, ticker };
};

export const useBinanceCandles = (symbol = 'BTCUSDT', interval = '1m') => {
  const [candles, setCandles] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    const sym = symbol.toLowerCase();

    // Fetch historical candles first
    fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=100`)
      .then(r => r.json())
      .then(data => {
        const formatted = data.map(c => ({
          time: Math.floor(c[0] / 1000),
          open: parseFloat(c[1]),
          high: parseFloat(c[2]),
          low: parseFloat(c[3]),
          close: parseFloat(c[4])
        }));
        setCandles(formatted);
      });

    // Subscribe to live candles
    wsRef.current = new WebSocket(`wss://stream.binance.com:9443/ws/${sym}@kline_${interval}`);
    wsRef.current.onmessage = (e) => {
      const { k } = JSON.parse(e.data);
      const candle = {
        time: Math.floor(k.t / 1000),
        open: parseFloat(k.o),
        high: parseFloat(k.h),
        low: parseFloat(k.l),
        close: parseFloat(k.c)
      };
      setCandles(prev => {
        const last = prev[prev.length - 1];
        if (last && last.time === candle.time) {
          return [...prev.slice(0, -1), candle];
        }
        return [...prev, candle];
      });
    };

    return () => wsRef.current?.close();
  }, [symbol, interval]);

  return candles;
};
