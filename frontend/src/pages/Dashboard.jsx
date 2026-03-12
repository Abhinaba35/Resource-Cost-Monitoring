import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CostChart from "../components/CostChart";
import { alertApi, analyticsApi } from "../api/api";
import { FaDollarSign, FaExclamationTriangle } from "react-icons/fa";

export default function Dashboard() {
  const [monthlyCost, setMonthlyCost] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [monthly, alertsRes] = await Promise.all([
          analyticsApi.monthlyCost(),
          alertApi.list(1, 5),
        ]);
        setMonthlyCost(monthly);
        setAlerts(alertsRes.data || []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalCurrentMonth = (() => {
    const entries = Object.entries(monthlyCost || {});
    if (!entries.length) return 0;
    const last = entries[entries.length - 1][1];
    return last || 0;
  })();

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Total Monthly Cost */}
          <div className="card col-span-2 p-6">
            <div className="flex items-center gap-4">
              <FaDollarSign className="text-4xl text-slate-50" />
              <div>
                <h2 className="text-sm font-semibold text-slate-100">
                  Total Monthly Cost
                </h2>
                <p className="text-3xl font-bold text-slate-50">
                  ${Number(totalCurrentMonth).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Latest month's total resource cost.
                </p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-4">
              <FaExclamationTriangle className="text-4xl text-slate-50" />
              <h2 className="text-sm font-semibold text-slate-100">
                Cost Alerts
              </h2>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              {alerts.length === 0 && (
                <p className="text-slate-500">
                  {loading ? "Loading..." : "No recent cost spikes."}
                </p>
              )}
              {alerts.map((a) => (
                <div
                  key={a.id}
                  className="rounded-lg border border-gray-600 bg-gray-900 p-3"
                >
                  <p className="font-medium text-gray-100">{a.message}</p>
                  <p className="mt-1 text-[11px] text-gray-400">
                    Resource ID: {a.resource_id} •{" "}
                    {new Date(a.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Chart */}
        <section className="card mt-8 p-6">
          <CostChart data={monthlyCost} />
        </section>
      </main>
    </div>
  );
}
