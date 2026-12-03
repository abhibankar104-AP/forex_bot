import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TradeHistory from "./pages/TradeHistory";

export default function App() {
  const [username, setUsername] = useState(null);

  // called after successful login
  const handleLogin = (loggedUser) => {
    setUsername(loggedUser);
  };

  // called on logout
  const handleLogout = () => {
    setUsername(null); // 🔥 THIS IS THE KEY
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* Login page */}
        <Route
          path="/"
          element={
            username ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            username ? (
              <Dashboard username={username} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Trade History */}
        <Route
          path="/history"
          element={
            username ? (
              <TradeHistory />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}
