import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function ProfitChart({ data }) {
  return (
    <div className="h-80 rounded-3xl bg-slate-900 p-4 shadow-xl">
      <h2 className="mb-4 text-xl font-semibold text-slate-100">Profit History</h2>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="timestamp" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155" }} />
          <Line type="monotone" dataKey="profit" stroke="#38bdf8" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProfitChart;
