import { Routes, Route, Navigate } from "react-router-dom";
import useStore from "./store/useStore";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import LiveArbitrage from "./pages/LiveArbitrage";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Bankroll from "./pages/Bankroll";
import BookmakerBalances from "./pages/BookmakerBalances";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="live" element={<LiveArbitrage />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
        <Route path="bankroll" element={<Bankroll />} />
        <Route path="balances" element={<BookmakerBalances />} />
      </Route>
    </Routes>
  );
}

export default App;
