import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CostChart from "../components/CostChart";
import { analyticsApi } from "../api/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// Pastel palette for charts (UI remains black & white)
const COLORS = ["#bfdbfe", "#bbf7d0", "#fed7aa", "#e9d5ff", "#fecaca", "#a5f3fc"];

export default function Analytics() {
  const [departmentSpending, setDepartmentSpending] = useState({});
  const [monthlyCost, setMonthlyCost] = useState({});
  const [topResources, setTopResources] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [dept, monthly, top] = await Promise.all([
        analyticsApi.departmentSpending(),
        analyticsApi.monthlyCost(),
        analyticsApi.topExpensiveResources(5),
      ]);
      setDepartmentSpending(dept);
      setMonthlyCost(monthly);
      setTopResources(top);
    };
    load();
  }, []);

  const deptData = Object.entries(departmentSpending || {}).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="grid gap-8 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-50">
              Department Spending
            </h2>
            {deptData.length === 0 ? (
              <p className="text-sm text-slate-400">
                No department data yet. Add resources to see spending.
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={deptData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={5}
                  >
                    {deptData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(16, 16, 18, 0.8)",
                      borderColor: "#1e293b",
                      borderRadius: 8,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <CostChart data={monthlyCost} height={350} />
        </section>
        <section className="card mt-8 p-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-50">
            Top 5 Most Expensive Resources
          </h2>
          {topResources.length === 0 ? (
            <p className="text-sm text-slate-400">
              No resources yet. Add some to see top spenders.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={topResources.map((r) => ({
                  name: r.name,
                  cost: r.cost_per_month,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(16, 16, 18, 0.8)",
                    borderColor: "#1e293b",
                    borderRadius: 8,
                  }}
                  formatter={(value) => `$${value}`}
                />
                <Bar dataKey="cost" fill="#e5e7eb" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </section>
      </main>
    </div>
  );
}
