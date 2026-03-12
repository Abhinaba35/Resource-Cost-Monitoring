import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

export default function CostChart({ data, height = 260 }) {
  const chartData = Object.entries(data || {}).map(([month, value]) => ({
    month,
    value,
  }));

  return (
    <div className="card p-6">
      <h3 className="mb-4 text-lg font-semibold text-slate-50">
        Monthly Cost Trend
      </h3>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#bfdbfe" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#bfdbfe" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="month" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              borderColor: "#1f2937",
              borderRadius: 8,
              boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#bfdbfe"
            strokeWidth={2}
            fill="url(#colorValue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
