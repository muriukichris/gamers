import useStore from "../store/useStore";

function Bankroll() {
  const opportunities = useStore((state) => state.opportunities);
  const totalProfit = opportunities.reduce((total, item) => total + item.net_profit, 0);
  const totalStake = opportunities.length * 100;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white">Bankroll Management</h2>
        <p className="mt-2 text-slate-400">Track available capital, exposure, and profits across your bookmaker accounts.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Total bankroll</p>
          <p className="mt-3 text-3xl font-semibold text-white">KES {totalStake.toFixed(2)}</p>
        </div>
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Total net profit</p>
          <p className="mt-3 text-3xl font-semibold text-white">KES {totalProfit.toFixed(2)}</p>
        </div>
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Expected ROI</p>
          <p className="mt-3 text-3xl font-semibold text-white">{opportunities.length ? `${((totalProfit / totalStake) * 100).toFixed(2)}%` : "0.00%"}</p>
        </div>
      </div>
    </div>
  );
}

export default Bankroll;
