import { useEffect } from "react";
import useStore from "../store/useStore";
import http from "../api/http";
import OpportunityTable from "../components/OpportunityTable";
import ProfitChart from "../charts/ProfitChart";
import { connectWebSocket } from "../websocket/client";

function Dashboard() {
  const opportunities = useStore((state) => state.opportunities);
  const setOpportunities = useStore((state) => state.setOpportunities);

  const addOpportunity = useStore((state) => state.addOpportunity);

  useEffect(() => {
    const fetchOpportunities = async () => {
      const response = await http.get("/opportunities");
      setOpportunities(response.data);
    };

    fetchOpportunities();
    const ws = connectWebSocket((message) => {
      if (message.type === "arbitrage_opportunity") {
        addOpportunity(message.payload);
      }
    });
    return () => ws.close();
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Live opportunities</p>
          <p className="mt-3 text-3xl font-semibold text-white">{opportunities.length}</p>
        </div>
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Latest ROI</p>
          <p className="mt-3 text-3xl font-semibold text-white">{opportunities[0] ? `${(opportunities[0].roi * 100).toFixed(2)}%` : "--"}</p>
        </div>
        <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Highest profit</p>
          <p className="mt-3 text-3xl font-semibold text-white">KES {opportunities[0] ? opportunities[0].net_profit.toFixed(2) : "0.00"}</p>
        </div>
      </div>

      <ProfitChart data={opportunities.slice(0, 10).map((opportunity) => ({ timestamp: new Date(opportunity.created_at).toLocaleTimeString(), profit: opportunity.net_profit }))} />

      <div>
        <h2 className="mb-4 text-xl font-semibold text-slate-100">Recent Arbitrage Opportunities</h2>
        <OpportunityTable opportunities={opportunities} />
      </div>
    </div>
  );
}

export default Dashboard;
