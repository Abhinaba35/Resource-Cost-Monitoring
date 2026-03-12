import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/api";
import { FaUserPlus, FaSignInAlt } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", full_name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        await authApi.register({
          email: form.email,
          password: form.password,
          full_name: form.full_name || undefined,
        });
      }
      const token = await authApi.login(form.email, form.password);
      localStorage.setItem("access_token", token.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = (newMode) => {
    setMode(newMode);
    setError("");
    setForm({ email: "", password: "", full_name: "" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="card w-full max-w-md p-8">
        <h1 className="mb-2 text-center text-2xl font-bold text-slate-50">
          Resource Cost Monitoring
        </h1>
        <p className="mb-6 text-center text-sm text-slate-400">
          Track and analyze your cloud resources with ease.
        </p>
        <div className="mb-6 flex justify-center gap-2">
          <button
            className={`flex-1 rounded-lg py-2.5 text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
              mode === "login"
                ? "bg-white text-slate-900 shadow-subtle"
                : "bg-transparent text-slate-300 border border-slate-700"
            }`}
            onClick={() => toggleMode("login")}
          >
            Login
          </button>
          <button
            className={`flex-1 rounded-lg py-2.5 text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
              mode === "register"
                ? "bg-white text-slate-900 shadow-subtle"
                : "bg-transparent text-slate-300 border border-slate-700"
            }`}
            onClick={() => toggleMode("register")}
          >
            Register
          </button>
        </div>
        {error && (
          <div className="mb-4 rounded-lg border border-gray-600 bg-gray-900 px-4 py-2.5 text-sm text-gray-200">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {mode === "register" && (
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              className="input"
              placeholder="Full Name"
            />
          )}
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="input"
            placeholder="Email Address"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="input"
            placeholder="Password"
            required
            minLength={6}
          />
          <button
            type="submit"
            className="btn-primary flex w-full items-center justify-center gap-2"
            disabled={loading}
          >
            {mode === "login" ? <FaSignInAlt /> : <FaUserPlus />}
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Login"
              : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
