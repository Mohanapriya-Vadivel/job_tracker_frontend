import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [dashboard, setDashboard] = useState({
    total: 0,
    applied: 0,
    shortlisted: 0,
    interview: 0,
    rejected: 0,
    offered: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const stats = [
    {
      title: "Total",
      value: dashboard.total,
      description: "All applications",
      icon: "📊",
      color: "from-slate-700 to-slate-900",
      bg: "bg-slate-50",
      text: "text-slate-700",
    },
    {
      title: "Applied",
      value: dashboard.applied,
      description: "Submitted roles",
      icon: "📩",
      color: "from-blue-500 to-indigo-600",
      bg: "bg-blue-50",
      text: "text-blue-700",
    },
    {
      title: "Shortlisted",
      value: dashboard.shortlisted,
      description: "Good progress",
      icon: "✅",
      color: "from-emerald-500 to-teal-600",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
    },
    {
      title: "Interview",
      value: dashboard.interview,
      description: "Interview stage",
      icon: "🎯",
      color: "from-violet-500 to-purple-600",
      bg: "bg-violet-50",
      text: "text-violet-700",
    },
    {
      title: "Rejected",
      value: dashboard.rejected,
      description: "Closed applications",
      icon: "📕",
      color: "from-red-500 to-rose-600",
      bg: "bg-red-50",
      text: "text-red-700",
    },
    {
      title: "Offered",
      value: dashboard.offered,
      description: "Final success",
      icon: "🏆",
      color: "from-amber-500 to-orange-600",
      bg: "bg-amber-50",
      text: "text-amber-700",
    },
  ];

  useEffect(() => {
    setLoading(true);
    setError("");

    const endpoint =
      user?.role === "ADMIN"
        ? "/applications/admin/dashboard"
        : "/applications/dashboard";

    api
      .get(endpoint)
      .then((response) => {
        setDashboard(response.data);
      })
      .catch((error) => {
        console.error("Failed to fetch dashboard:", error);
        setError("Failed to fetch dashboard summary.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-slate-200 bg-white p-6 lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xl font-black text-white shadow-lg shadow-indigo-200">
            J
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">JobTrackr</h2>
            <p className="text-xs font-semibold text-slate-400">Career workspace</p>
          </div>
        </div>

        <nav className="mt-10 space-y-2">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex w-full items-center gap-3 rounded-2xl bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition-all duration-300"
          >
            <span>📊</span>
            Dashboard
          </button>

          <button
            onClick={() => navigate("/applications")}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-600 transition-all duration-300 hover:bg-slate-50 hover:text-indigo-700"
          >
            <span>📁</span>
            Applications
          </button>

          {user?.role !== "ADMIN" && (
            <button
              onClick={() => navigate("/applications/create")}
              className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-600 transition-all duration-300 hover:bg-slate-50 hover:text-indigo-700"
            >
              <span>➕</span>
              Create Application
            </button>
          )}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-slate-50 p-5">
          <p className="text-sm font-bold text-slate-900">
            {user?.name || "User"}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-500">
            {user?.role || "USER"}
          </p>

          <button
            onClick={handleLogout}
            className="mt-4 w-full rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-red-600 shadow-sm transition-all duration-300 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="lg:ml-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {user?.role === "ADMIN" ? "Admin Dashboard" : "My Dashboard"}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500">
                Welcome back, {user?.name || "User"} 👋
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/applications")}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-all duration-300 hover:bg-slate-50 hover:text-indigo-700"
              >
                View Applications
              </button>

              {user?.role !== "ADMIN" && (
                <button
                  onClick={() => navigate("/applications/create")}
                  className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300"
                >
                  + New Application
                </button>
              )}

              <button
                onClick={handleLogout}
                className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition-all duration-300 hover:bg-red-100 lg:hidden"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <section className="px-4 py-6 sm:px-6 lg:px-10">
          <div className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 p-6 text-white shadow-2xl shadow-indigo-100 sm:p-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-indigo-100 ring-1 ring-white/10">
                  {user?.role === "ADMIN"
                    ? "Overall Application Summary"
                    : "Your Application Summary"}
                </p>

                <h2 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Track your hiring pipeline like a professional product dashboard.
                </h2>

                <p className="mt-4 max-w-2xl text-indigo-100">
                  Monitor application progress, interview movement, and outcomes from one clean workspace.
                </p>
              </div>

              <div className="rounded-3xl bg-white/10 p-6 text-center ring-1 ring-white/10 backdrop-blur-xl">
                <p className="text-sm font-semibold text-indigo-100">
                  Total Applications
                </p>
                <p className="mt-2 text-5xl font-black">{dashboard.total}</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="h-10 w-10 rounded-2xl bg-slate-200"></div>
                  <div className="mt-6 h-4 w-24 rounded bg-slate-200"></div>
                  <div className="mt-3 h-8 w-16 rounded bg-slate-200"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg} text-2xl`}
                    >
                      {item.icon}
                    </div>

                    <div
                      className={`h-2 w-20 rounded-full bg-gradient-to-r ${item.color}`}
                    ></div>
                  </div>

                  <div className="mt-6">
                    <p className="text-sm font-bold text-slate-500">
                      {item.title}
                    </p>

                    <p className="mt-2 text-4xl font-black text-slate-900">
                      {item.value}
                    </p>

                    <p className={`mt-2 text-sm font-semibold ${item.text}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900">
                Quick Actions
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => navigate("/applications")}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left font-bold text-slate-700 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  📁 View Applications
                </button>

                {user?.role !== "ADMIN" && (
                  <button
                    onClick={() => navigate("/applications/create")}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left font-bold text-slate-700 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    ➕ Create Application
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900">
                Profile Summary
              </h3>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="text-sm font-semibold text-slate-500">
                    Name
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {user?.name || "User"}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="text-sm font-semibold text-slate-500">
                    Role
                  </span>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    {user?.role || "USER"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;