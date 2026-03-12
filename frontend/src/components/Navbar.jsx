import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "bg-slate-800 text-slate-50"
      : "text-slate-300 hover:text-white";

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-800 bg-glass-morphism backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-950 shadow-subtle">
            RCM
          </div>
          <span className="text-lg font-semibold text-slate-100">
            RCM
          </span>
        </Link>
        <div className="hidden items-center gap-2 text-sm md:flex">
          <Link className={`rounded-lg px-3 py-1.5 font-medium ${isActive("/dashboard")}`} to="/dashboard">
            Dashboard
          </Link>
          <Link className={`rounded-lg px-3 py-1.5 font-medium ${isActive("/resources")}`} to="/resources">
            Resources
          </Link>
          <Link className={`rounded-lg px-3 py-1.5 font-medium ${isActive("/analytics")}`} to="/analytics">
            Analytics
          </Link>
        </div>
        <div className="flex items-center">
          <button
            onClick={handleLogout}
            className="ml-3 flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-400 hover:text-white"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
