import { LogOut } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <p className="text-sm text-cyan-300">TestForge AI</p>
            <h1 className="text-lg font-semibold">Developer QA Workspace</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-300 sm:block">{user?.name}</span>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800"
              onClick={handleLogout}
              title="Log out"
              type="button"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
