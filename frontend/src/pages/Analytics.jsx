import useStore from "../store/useStore";
import ProfitChart from "../charts/ProfitChart";

function Analytics() {
  const opportunities = useStore((state) => state.opportunities);
  const roiData = opportunities.slice(0, 12).map((item) => ({ label: new Date(item.created_at).toLocaleTimeString(), value: item.roi * 100 }));

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white">Analytics</h2>
        <p className="mt-2 text-slate-400">Performance metrics, success rates, and bookmaker combinations.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ProfitChart data={opportunities.slice(0, 10).map((opportunity) => ({ timestamp: new Date(opportunity.created_at).toLocaleTimeString(), profit: opportunity.net_profit }))} />
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <h3 className="mb-4 text-lg font-semibold">Summary</h3>
          <p className="text-slate-300">Total opportunities: {opportunities.length}</p>
          <p className="text-slate-300">Average ROI: {opportunities.length ? `${(opportunities.reduce((acc, op) => acc + op.roi, 0) / opportunities.length * 100).toFixed(2)}%` : "0.00%"}</p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
