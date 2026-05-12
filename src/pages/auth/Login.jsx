import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white/10 backdrop-blur-xl">

        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white relative overflow-hidden">

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-black/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-lg flex items-center justify-center text-2xl font-extrabold shadow-lg">
              J
            </div>

            <h1 className="mt-10 text-4xl font-extrabold leading-tight">
              Welcome back to your career dashboard.
            </h1>

            <p className="mt-5 text-lg leading-8 text-indigo-100">
              Track applications, manage interviews, monitor progress, and stay organized with a premium ATS-style experience.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 mt-12">
            <div className="rounded-2xl bg-white/15 backdrop-blur-lg p-4 border border-white/10">
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-sm text-indigo-100 mt-1">Tracking</p>
            </div>

            <div className="rounded-2xl bg-white/15 backdrop-blur-lg p-4 border border-white/10">
              <p className="text-2xl font-bold">Smart</p>
              <p className="text-sm text-indigo-100 mt-1">Workflow</p>
            </div>

            <div className="rounded-2xl bg-white/15 backdrop-blur-lg p-4 border border-white/10">
              <p className="text-2xl font-bold">Pro</p>
              <p className="text-sm text-indigo-100 mt-1">Experience</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-10 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">

            <div className="mb-8">
              <p className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-700">
                Job Application Tracker
              </p>

              <h1 className="mt-5 text-4xl font-extrabold text-slate-900">
                Login to your account
              </h1>

              <p className="mt-3 text-slate-500 leading-7">
                Continue managing your applications with a modern and professional workspace.
              </p>
            </div>

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3.5 text-white font-bold shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-indigo-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="font-bold text-indigo-600 hover:text-indigo-700 transition-all duration-300"
                >
                  Create Account
                </button>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;