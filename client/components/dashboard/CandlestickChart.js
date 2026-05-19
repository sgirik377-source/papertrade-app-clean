import { useEffect, useRef, useState } from 'react';
import { useBinanceCandles } from '../../hooks/useBinance';

const INTERVALS = [
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '1h', value: '1h' },
  { label: '4h', value: '4h' },
  { label: '1D', value: '1d' }
];

export default function CandlestickChart({ symbol = 'BTCUSDT' }) {
  const [interval, setInterval] = useState('1m');
  const chartRef = useRef(null);
  const containerRef = useRef(null);
  const seriesRef = useRef(null);
  const candles = useBinanceCandles(symbol, interval);

  useEffect(() => {
    let chart;
    const init = async () => {
      if (!containerRef.current) return;
      const { createChart } = await import('lightweight-charts');

      chart = createChart(containerRef.current, {
        layout: { background: { color: '#161b27' }, textColor: '#9ca3af' },
        grid: { vertLines: { color: '#1c2333' }, horzLines: { color: '#1c2333' } },
        crosshair: { mode: 1 },
        rightPriceScale: { borderColor: '#30363d' },
        timeScale: { borderColor: '#30363d', timeVisible: true, secondsVisible: false },
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight || 400
      });

      seriesRef.current = chart.addCandlestickSeries({
        upColor: '#0ecb81',
        downColor: '#f6465d',
        borderUpColor: '#0ecb81',
        borderDownColor: '#f6465d',
        wickUpColor: '#0ecb81',
        wickDownColor: '#f6465d'
      });

      chartRef.current = chart;

      const ro = new ResizeObserver(() => {
        if (containerRef.current && chart) {
          chart.applyOptions({ width: containerRef.current.clientWidth });
        }
      });
      ro.observe(containerRef.current);
    };

    init();
    return () => { chartRef.current?.remove(); chartRef.current = null; };
  }, [interval]);

  useEffect(() => {
    if (seriesRef.current && candles.length > 0) {
      seriesRef.current.setData(candles);
    }
  }, [candles]);

  return (
    <div className="card h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold">{symbol}</span>
          <span className="text-xs text-gray-400 bg-dark-600 px-2 py-0.5 rounded">Candlestick</span>
        </div>
        <div className="flex gap-1">
          {INTERVALS.map(iv => (
            <button key={iv.value} onClick={() => setInterval(iv.value)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                interval === iv.value
                  ? 'bg-brand-primary text-dark-900 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-dark-600'
              }`}>
              {iv.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={containerRef} className="flex-1 min-h-[350px] md:min-h-[400px]" />
    </div>
  );
}
