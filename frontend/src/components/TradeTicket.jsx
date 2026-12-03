import "./TradeTicket.css";

export default function TradeTicket({ data }) {
  // data format: "YYYY-MM-DD,HH:MM:SS,SYMBOL,HIT,BALANCE"
  const [date, time, symbol, hit, balance] = data.split(",");

  return (
    <div className={`ticket ${hit.toLowerCase()}`}>
      <div className="ticket-header">{symbol}</div>
      <div className="ticket-body">
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Time:</strong> {time}</p>
        <p><strong>Result:</strong> {hit}</p>
        <p><strong>Balance:</strong> ${balance}</p>
      </div>
    </div>
  );
}
