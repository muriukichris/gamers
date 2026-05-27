import { Link, Outlet, useNavigate } from "react-router-dom";
import useStore from "../store/useStore";
import { setAuthToken } from "../api/http";

function MainLayout() {
  const navigate = useNavigate();
  const clearToken = useStore((state) => state.clearToken);
  const token = useStore((state) => state.token);

  const logout = () => {
    clearToken();
    setAuthToken("");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 px-6 py-4 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Gamer</h1>
            <p className="text-sm text-slate-400">Real-time Kenyan arbitrage scanner</p>
          </div>
          <nav className="flex items-center gap-3 text-sm text-slate-300">
            <Link to="/" className="hover:text-white">Dashboard</Link>
            <Link to="/live" className="hover:text-white">Live</Link>
            <Link to="/analytics" className="hover:text-white">Analytics</Link>
            <Link to="/bankroll" className="hover:text-white">Bankroll</Link>
            <Link to="/balances" className="hover:text-white">Balances</Link>
            <Link to="/settings" className="hover:text-white">Settings</Link>
          </nav>
          <button onClick={logout} className="rounded-xl bg-slate-700 px-4 py-2 text-sm hover:bg-slate-600">
            Logout
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
