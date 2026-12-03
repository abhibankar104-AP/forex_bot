import { useEffect, useState } from "react";
import { getTradeLogs } from "../api/api";
import TradeTicket from "../components/TradeTicket";
import "./TradeHistory.css";
import Header from "./Header";

export default function TradeHistory({ username, onLogout }) {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const res = await getTradeLogs();
    setLogs(res);
  };

  useEffect(() => {
    fetchLogs(); // initial fetch
    const interval = setInterval(fetchLogs, 2000); // check every 2 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Header username={username} onLogout={onLogout} />
      <div className="trade-history">
        <h2>Trade History</h2>
        {logs.length === 0 ? (
          <p>No trades yet.</p>
        ) : (
          logs.map((log, idx) => (
            <TradeTicket key={idx} data={log} />
          ))
        )}
      </div>
    </>
  );
}
