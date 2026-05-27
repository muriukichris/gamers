function Settings() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white">Settings</h2>
        <p className="mt-2 text-slate-400">Configure alerts, thresholds, and bookmaker API access tokens.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <h3 className="mb-4 text-lg font-semibold">Alert thresholds</h3>
          <p className="text-slate-300">Telegram and email alerts can be configured inside the backend .env file and monitored here.</p>
        </div>
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <h3 className="mb-4 text-lg font-semibold">Security</h3>
          <p className="text-slate-300">JWT authentication, role-based access, rate limiting, and secure CORS are enabled server-side.</p>
        </div>
      </div>
    </div>
  );
}

export default Settings;
