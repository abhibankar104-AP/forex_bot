import { useEffect, useState, useRef } from "react";
import { getMarket, getStrategies, startBot, stopBot, getTradeLogs } from "../api/api";
import Header from "./Header";
import "./Dashboard.css";

// Import Recharts components
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard({ username, onLogout }) {
  const [market, setMarket] = useState({});
  const [strategies, setStrategies] = useState([]);
  const [symbol, setSymbol] = useState("EURUSD");
  const [strategy, setStrategy] = useState(""); // 🔥 Add selected strategy state

  const [target, setTarget] = useState(null);
  const [stoploss, setStoploss] = useState(null);
  const [botRunning, setBotRunning] = useState(false);

  const [tradeCount, setTradeCount] = useState(0);
  const [pnl, setPnl] = useState(0);

  const lastTradeCountRef = useRef(0);
  const initialBalanceRef = useRef(null);

  // Price history for 4 symbols
  const [priceHistory, setPriceHistory] = useState({
    EURUSD: [],
    GBPUSD: [],
    USDJPY: [],
    AUDUSD: [],
  });

  // Load strategies
  useEffect(() => {
    getStrategies().then(res => {
      setStrategies(res);
      if (res.length > 0) setStrategy(res[0]); // 🔥 default selected
    });
  }, []);

  // Live market & price history update
  useEffect(() => {
    const interval = setInterval(() => {
      getMarket().then(data => {
        setMarket(data);

        // Update price history for each symbol
        const updatedHistory = { ...priceHistory };
        Object.keys(data).forEach(sym => {
          if (!updatedHistory[sym]) updatedHistory[sym] = [];
          updatedHistory[sym] = [
            ...updatedHistory[sym].slice(-29), // Keep last 30 points
            { time: new Date().toLocaleTimeString(), price: data[sym] },
          ];
        });
        setPriceHistory(updatedHistory);
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [priceHistory]);

  // Poll trade history for PnL, trade count, and auto-start next trade
  useEffect(() => {
    const interval = setInterval(async () => {
      const logs = await getTradeLogs();
      if (!logs || logs.length === 0) return;

      // First trade → set initial balance
      if (initialBalanceRef.current === null) {
        const first = logs[0].split(",");
        initialBalanceRef.current = Number(first[4]);
      }

      // New trade detected
      if (logs.length !== lastTradeCountRef.current) {
        lastTradeCountRef.current = logs.length;
        setTradeCount(logs.length);

        const lastTrade = logs[logs.length - 1].split(",");
        const latestBalance = Number(lastTrade[4]);
        setPnl(latestBalance - initialBalanceRef.current);

        // 🔁 Auto-start next trade if bot is running
        if (botRunning && strategy) {
          const res = await startBot(username, symbol, strategy); // 🔥 use selected strategy
          setTarget(res.target);
          setStoploss(res.stoploss);
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [botRunning, username, symbol, strategy]);

  const handleStartBot = async () => {
    if (!strategy) return;
    const res = await startBot(username, symbol, strategy); // 🔥 use selected strategy
    setTarget(res.target);
    setStoploss(res.stoploss);
    setBotRunning(true);
  };

  const handleStopBot = async () => {
    await stopBot(username);
    setBotRunning(false);
  };

  return (
    <>
      <Header username={username} onLogout={onLogout} />

      <div className="dashboard">
        <h2 className="welcome">Dashboard</h2>

        {/* Performance Strip */}
        <div className="performance-strip">
          <div>
            <span className="label">Trades</span>
            <span className="value">{tradeCount}</span>
          </div>
          <div>
            <span className="label">PnL</span>
            <span className={`value ${pnl >= 0 ? "profit" : "loss"}`}>
              $ {pnl.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="label">Status</span>
            <span className={`value ${botRunning ? "running" : "stopped"}`}>
              {botRunning ? "RUNNING" : "STOPPED"}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div>
            <label>Symbol</label>
            <select value={symbol} onChange={e => setSymbol(e.target.value)}>
              {Object.keys(market).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Strategy</label>
            <select
              value={strategy}                 // 🔥 bind to selected strategy
              onChange={e => setStrategy(e.target.value)} // 🔥 update on change
            >
              {strategies.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Bot Control */}
        <div className="bot-control">
          {!botRunning ? (
            <button className="start" onClick={handleStartBot}>Start Bot</button>
          ) : (
            <button className="stop" onClick={handleStopBot}>Stop Bot</button>
          )}
        </div>

        {/* Live Boxes */}
        <div className="live-boxes">
          <div className="box stoploss">
            <h4>Stoploss</h4>
            <p>{stoploss}</p>
          </div>
          <div className="box price">
            <h4>Live Price</h4>
            <p>{market[symbol]}</p>
          </div>
          <div className="box target">
            <h4>Target</h4>
            <p>{target}</p>
          </div>
        </div>

        {/* LIVE CHART */}
        <div className="chart-container">
          <h3>{symbol} Price Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceHistory[symbol]}>
              <XAxis dataKey="time" tick={{ fontSize: 12 }} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="price" stroke="#4caf50" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
