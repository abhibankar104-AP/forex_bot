import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/api";
import "./Header.css";

export default function Header({ username, onLogout }) {
  const navigate = useNavigate();

  const handleViewHistory = () => {
    const confirmStop = window.confirm(
      "⚠️ Warning: Bot will stop while viewing Trade History. Continue?"
    );

    if (confirmStop) {
      navigate("/history");
    }
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm(
      "Are you sure?\nBot will stop and trade history will be cleared."
    );

    if (!confirmLogout) return;

    await logoutUser(username); // 🔥 backend call
    onLogout();                 // clear frontend state
    navigate("/");              // go to login
  };

  return (
    <header className="header">
      <h1 className="logo">Forex Demo Bot</h1>

      <div className="header-right">
        <button className="history-btn" onClick={handleViewHistory}>
          View Trade History
        </button>

        <span className="username">Hi, {username}</span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
