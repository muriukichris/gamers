import React from "react";

function OpportunityTable({ opportunities }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-slate-900 p-4 shadow-xl">
      <table className="min-w-full divide-y divide-slate-700 text-left text-sm">
        <thead className="border-b border-slate-700 text-slate-400">
          <tr>
            <th className="px-4 py-3">Event</th>
            <th className="px-4 py-3">Market</th>
            <th className="px-4 py-3">ROI</th>
            <th className="px-4 py-3">Profit</th>
            <th className="px-4 py-3">Bookmakers</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {opportunities.map((opportunity) => (
            <tr key={opportunity.id} className="hover:bg-slate-800">
              <td className="px-4 py-3">{opportunity.event_name}</td>
              <td className="px-4 py-3">{opportunity.market}</td>
              <td className="px-4 py-3">{(opportunity.roi * 100).toFixed(2)}%</td>
              <td className="px-4 py-3">KES {opportunity.net_profit.toFixed(2)}</td>
              <td className="px-4 py-3">{opportunity.bookmakers.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OpportunityTable;
