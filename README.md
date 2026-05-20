# PaperTrade — Full-Stack Paper Trading Dashboard

A production-style paper trading dashboard with live Binance crypto prices, candlestick charts, portfolio management, and JWT authentication.

## Tech Stack
- **Frontend:** Next.js 13 + Tailwind CSS + TradingView Lightweight Charts
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (JSON Web Tokens)
- **Live Data:** Binance WebSocket API

---

## Folder Structure
```
trading-app/
├── client/          # Next.js frontend
│   ├── components/
│   │   ├── common/       # Navbar, Sidebar, LoadingSpinner
│   │   ├── dashboard/    # PriceTicker, CandlestickChart, Watchlist, PortfolioStats
│   │   └── trading/      # TradePanel, TradeHistory
│   ├── context/          # AuthContext (global state)
│   ├── hooks/            # useBinance (WebSocket hooks)
│   ├── pages/            # index, login, register, dashboard, portfolio
│   ├── styles/           # globals.css
│   └── utils/            # api.js, format.js
└── server/          # Express backend
    ├── models/           # User, Trade, Portfolio (Mongoose schemas)
    ├── routes/           # auth, trades, portfolio, prices
    ├── middleware/        # JWT auth middleware
    └── index.js          # Entry point
```

---

## Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

---

## Quick Setup

### 1. Clone and install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure environment variables

**Server** — create `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/papertrading
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Client** — create `client/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://papertrade-backend.onrender.com/api
```

### 3. Start MongoDB
```bash
# Local
mongod

# Or use MongoDB Atlas — paste your Atlas URI in server/.env
```

### 4. Run the app

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features
- ✅ Register/Login/Logout with JWT
- ✅ $10,000 virtual starting balance
- ✅ Live BTC/ETH/BNB/SOL prices via Binance WebSocket
- ✅ Real-time candlestick chart (1m, 5m, 15m, 1h, 4h, 1D)
- ✅ Buy/Sell simulation with market orders
- ✅ Portfolio with open positions & avg buy price
- ✅ Profit/Loss calculation per trade and overall
- ✅ Trade history table
- ✅ Watchlist with 8 crypto pairs
- ✅ Dark theme professional UI
- ✅ Mobile responsive

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (auth required) |

### Trades
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/trades/buy` | Place buy order |
| POST | `/api/trades/sell` | Place sell order |
| GET | `/api/trades/history` | Get trade history |

### Portfolio
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/portfolio` | Get full portfolio |
| GET | `/api/portfolio/summary` | Get portfolio summary |

### Prices
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/prices` | Get all watchlist prices |
| GET | `/api/prices/:symbol` | Get specific symbol price |

---

## Deployment

### Backend (Railway / Render / Heroku)
1. Push `server/` to a repo
2. Set environment variables in dashboard
3. Start command: `node index.js`

### Frontend (Vercel — recommended)
1. Push `client/` to a repo
2. Import to Vercel
3. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL

### MongoDB Atlas (Production DB)
1. Create free cluster at mongodb.com/atlas
2. Get connection string
3. Replace `MONGODB_URI` in server `.env`

---

## Notes
- Binance WebSocket connects directly from the browser (no API key needed)
- Paper trading resets are not built-in; to reset, delete the user from MongoDB
- For production, add rate limiting (express-rate-limit) and HTTPS
