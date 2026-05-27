import { useState } from "react";
import { useNavigate } from "react-router-dom";
import http, { setAuthToken } from "../api/http";
import useStore from "../store/useStore";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const setToken = useStore((state) => state.setToken);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await http.post(
        "/auth/login",
        new URLSearchParams({ username: email, password }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const token = response.data.access_token;
      setToken(token);
      setAuthToken(token);
      navigate("/");
    } catch (err) {
      setError("Login failed, please check credentials.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-slate-900 p-8 shadow-2xl">
        <h2 className="mb-2 text-3xl font-semibold text-white">Sign in</h2>
        <p className="mb-6 text-slate-400">Enter your account credentials to access the Gamer dashboard.</p>
        {error && <div className="mb-4 rounded-xl bg-rose-500/20 p-3 text-sm text-rose-200">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm text-slate-300">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-sky-500"
              required
            />
          </label>
          <label className="block text-sm text-slate-300">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-sky-500"
              required
            />
          </label>
          <button type="submit" className="w-full rounded-2xl bg-sky-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-sky-400">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
