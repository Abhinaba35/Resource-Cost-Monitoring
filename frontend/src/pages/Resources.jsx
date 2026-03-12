import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ResourceCard from "../components/ResourceCard";
import { resourceApi } from "../api/api";
import { FaPlus } from "react-icons/fa";

const RESOURCE_TYPES = ["server", "laptop", "software", "equipment", "subscription"];

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1 });
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    type: "server",
    department: "",
    cost_per_month: "",
  });

  const loadResources = async (page = 1) => {
    setLoading(true);
    try {
      const res = await resourceApi.list(page, 20);
      setResources(res.data || []);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources(1);
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setCreating(true);
    try {
      await resourceApi.create({
        ...form,
        cost_per_month: Number(form.cost_per_month),
      });
      setForm({ name: "", type: "server", department: "", cost_per_month: "" });
      await loadResources(1);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create resource");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    await resourceApi.remove(id);
    await loadResources(pagination.page || 1);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="grid gap-8 md:grid-cols-[1fr,2fr]">
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-50">
              Add New Resource
            </h2>
            {error && (
              <div className="mb-3 rounded-lg border border-gray-600 bg-gray-900 px-3 py-2 text-xs text-gray-200">
                {error}
              </div>
            )}
            <form onSubmit={handleCreate} className="space-y-4 text-sm">
              <input
                className="input"
                name="name"
                placeholder="Resource Name (e.g., AWS EC2 t3.micro)"
                value={form.name}
                onChange={handleChange}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <select
                  className="input"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  {RESOURCE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </option>
                  ))}
                </select>
                <input
                  className="input"
                  name="department"
                  placeholder="Department"
                  value={form.department}
                  onChange={handleChange}
                  required
                />
              </div>
              <input
                type="number"
                min="0"
                step="0.01"
                className="input"
                name="cost_per_month"
                placeholder="Cost per month (USD)"
                value={form.cost_per_month}
                onChange={handleChange}
                required
              />
              <button
                className="btn-primary flex w-full items-center justify-center gap-2"
                type="submit"
                disabled={creating}
              >
                <FaPlus />
                {creating ? "Saving..." : "Save Resource"}
              </button>
            </form>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-50">
                Existing Resources
              </h2>
              <p className="text-sm text-slate-400">
                {loading ? "Loading..." : `${pagination.total || 0} total`}
              </p>
            </div>
            {loading && <p className="text-slate-400">Loading resources...</p>}
            <div className="grid gap-4 md:grid-cols-2">
              {resources.map((r) => (
                <ResourceCard key={r.id} resource={r} onDelete={handleDelete} />
              ))}
              {!loading && resources.length === 0 && (
                <p className="card p-6 text-center text-slate-400">
                  No resources found. Add one to get started!
                </p>
              )}
            </div>
            {pagination.total_pages > 1 && (
              <div className="mt-4 flex items-center justify-end gap-2 text-sm text-slate-400">
                <button
                  disabled={pagination.page <= 1}
                  onClick={() => loadResources(pagination.page - 1)}
                  className="btn-secondary"
                >
                  Prev
                </button>
                <span>
                  Page {pagination.page} of {pagination.total_pages}
                </span>
                <button
                  disabled={pagination.page >= pagination.total_pages}
                  onClick={() => loadResources(pagination.page + 1)}
                  className="btn-secondary"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
