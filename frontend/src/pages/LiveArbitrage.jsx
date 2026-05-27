import { useEffect } from "react";
import useStore from "../store/useStore";
import { connectWebSocket } from "../websocket/client";
import OpportunityTable from "../components/OpportunityTable";

function LiveArbitrage() {
  const opportunities = useStore((state) => state.opportunities);
  const setOpportunities = useStore((state) => state.setOpportunities);

  const addOpportunity = useStore((state) => state.addOpportunity);

  useEffect(() => {
    const ws = connectWebSocket((message) => {
      if (message.type === "arbitrage_opportunity") {
        addOpportunity(message.payload);
      }
    });
    return () => ws.close();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-white">Live Arbitrage Feed</h2>
        <p className="mt-2 text-slate-400">Receive real-time odds and immediate scanning for Kenyan bookmakers.</p>
      </div>
      <OpportunityTable opportunities={opportunities} />
    </div>
  );
}

export default LiveArbitrage;
