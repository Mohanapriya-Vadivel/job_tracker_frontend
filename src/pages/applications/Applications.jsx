import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Applications() {
  const { user } = useAuth();

  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  const navigate = useNavigate();

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPLIED":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "SHORTLISTED":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "INTERVIEW":
        return "bg-violet-50 text-violet-700 border-violet-200";
      case "OFFERED":
        return "bg-green-50 text-green-700 border-green-200";
      case "REJECTED":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case "FULL_TIME":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "PART_TIME":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "INTERNSHIP":
        return "bg-pink-50 text-pink-700 border-pink-200";
      case "REMOTE":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleDelete = (id) => {
    api
      .delete(`/applications/${id}`)
      .then(() => {
        setApplications(applications.filter((app) => app.id !== id));
        setDeleteId(null);
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to delete application");
        setDeleteId(null);
      });
  };

  useEffect(() => {
    setLoading(true);

    api
      .get("/applications?page=0&size=5")
      .then((response) => {
        setApplications(response.data);
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to fetch applications");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-700">
                Job Application Tracker
              </p>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Applications List
              </h1>

              <p className="mt-3 max-w-2xl text-slate-500">
                View, manage, edit, and track all your job applications in one professional dashboard.
              </p>
            </div>

            {user?.role !== "ADMIN" && (
              <button
                onClick={() => navigate("/applications/create")}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300"
              >
                + Add Application
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="h-4 w-24 rounded-full bg-slate-200"></div>
                <div className="mt-6 h-6 w-3/4 rounded bg-slate-200"></div>
                <div className="mt-4 h-4 w-1/2 rounded bg-slate-200"></div>
                <div className="mt-8 space-y-3">
                  <div className="h-4 rounded bg-slate-200"></div>
                  <div className="h-4 rounded bg-slate-200"></div>
                  <div className="h-4 rounded bg-slate-200"></div>
                  <div className="h-4 rounded bg-slate-200"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && applications.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-50 text-3xl">
              📄
            </div>

            <h2 className="mt-6 text-2xl font-extrabold text-slate-900">
              No applications found
            </h2>

            <p className="mx-auto mt-3 max-w-md text-slate-500">
              Start adding your job applications and track your hiring progress in a clean dashboard.
            </p>

            {user?.role !== "ADMIN" && (
              <button
                onClick={() => navigate("/applications/create")}
                className="mt-6 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Add First Application
              </button>
            )}
          </div>
        )}

        {!loading && applications.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${getStatusStyle(
                        app.applicationStatus
                      )}`}
                    >
                      {app.applicationStatus}
                    </span>

                    <h2 className="mt-4 text-xl font-extrabold leading-snug text-slate-900">
                      {app.jobTitle}
                    </h2>

                    <p className="mt-1 font-semibold text-slate-500">
                      {app.companyName}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${getTypeStyle(
                      app.jobType
                    )}`}
                  >
                    {app.jobType}
                  </span>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="font-semibold text-slate-500">Location</span>
                    <span className="text-right font-bold text-slate-800">
                      {app.location || "Not specified"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="font-semibold text-slate-500">
                      Applied Date
                    </span>
                    <span className="text-right font-bold text-slate-800">
                      {app.appliedDate || "Not specified"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3">
                    <span className="font-semibold text-slate-500">Source</span>
                    <span className="text-right font-bold text-slate-800">
                      {app.jobSource || "Not specified"}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-slate-500">Job Link</p>

                  {app.jobLink ? (
                    <a
                      href={app.jobLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block truncate text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                    >
                      {app.jobLink}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-400">No link added</p>
                  )}
                </div>

                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-500">Notes</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700">
                    {app.notes || "No notes added for this application."}
                  </p>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => navigate(`/applications/edit/${app.id}`)}
                    className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(app.id)}
                    className="flex-1 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition-all duration-300 hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl">
              ⚠️
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
              Delete application?
            </h2>

            <p className="mt-3 text-slate-500">
              This action cannot be undone. The selected job application will be permanently removed.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 rounded-2xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;