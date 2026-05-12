import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditApplication() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [applicationData, setApplicationData] = useState({
    companyName: "",
    jobTitle: "",
    jobType: "",
    location: "",
    appliedDate: "",
    applicationStatus: "",
    jobSource: "",
    jobLink: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    setFetchLoading(true);

    api
      .get(`/applications/${id}`)
      .then((response) => {
        setApplicationData(response.data);
      })
      .catch((error) => {
        console.error("Failed to fetch application:", error);
        setError("Failed to fetch application details.");
      })
      .finally(() => {
        setFetchLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setApplicationData({
      ...applicationData,
      [e.target.name]: e.target.value,
    });

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    api
      .put(`/applications/${id}`, applicationData)
      .then(() => {
        navigate("/applications");
      })
      .catch((error) => {
        console.error("Failed to update application:", error);
        setError("Failed to update application. Please check the details and try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 h-44 animate-pulse rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="h-5 w-40 rounded-full bg-slate-200"></div>
            <div className="mt-6 h-10 w-72 rounded bg-slate-200"></div>
            <div className="mt-4 h-4 w-96 max-w-full rounded bg-slate-200"></div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="grid gap-6 md:grid-cols-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <div key={item}>
                  <div className="mb-2 h-4 w-28 rounded bg-slate-200"></div>
                  <div className="h-12 rounded-2xl bg-slate-200"></div>
                </div>
              ))}

              <div className="md:col-span-2">
                <div className="mb-2 h-4 w-28 rounded bg-slate-200"></div>
                <div className="h-32 rounded-2xl bg-slate-200"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="inline-flex rounded-full bg-violet-50 px-4 py-1.5 text-sm font-semibold text-violet-700">
                Edit Application
              </p>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Update Application
              </h1>

              <p className="mt-3 max-w-2xl text-slate-500">
                Update job details, application status, source, and notes without changing your workflow.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/applications")}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-all duration-300 hover:bg-slate-50 hover:text-indigo-700"
            >
              Back to Applications
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-8 border-b border-slate-100 pb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Application Details
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Keep your application information accurate and up to date.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Job Title
              </label>
              <input
                type="text"
                name="jobTitle"
                value={applicationData.jobTitle}
                onChange={handleChange}
                placeholder="Frontend Developer"
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={applicationData.companyName}
                onChange={handleChange}
                placeholder="Zoho"
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Job Type
              </label>
              <select
                name="jobType"
                value={applicationData.jobType}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">Select Job Type</option>
                <option value="FULL_TIME">Full Time</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="REMOTE">Remote</option>
                <option value="HYBRID">Hybrid</option>
                <option value="WORK_FROM_OFFICE">Work From Office</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={applicationData.location}
                onChange={handleChange}
                placeholder="Chennai / Remote"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Applied Date
              </label>
              <input
                type="date"
                name="appliedDate"
                value={applicationData.appliedDate}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Application Status
              </label>
              <select
                name="applicationStatus"
                value={applicationData.applicationStatus}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">Select Application Status</option>
                <option value="APPLIED">Applied</option>
                <option value="SHORTLISTED">Shortlisted</option>
                <option value="INTERVIEW">Interview</option>
                <option value="REJECTED">Rejected</option>
                <option value="OFFERED">Offered</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Job Source
              </label>
              <select
                name="jobSource"
                value={applicationData.jobSource}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              >
                <option value="">Select Job Source</option>
                <option value="LINKEDIN">LinkedIn</option>
                <option value="NAUKRI">Naukri</option>
                <option value="INDEED">Indeed</option>
                <option value="REFERRAL">Referral</option>
                <option value="COMPANY_WEBSITE">Company Website</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Job Link
              </label>
              <input
                type="text"
                name="jobLink"
                value={applicationData.jobLink}
                onChange={handleChange}
                placeholder="https://company.com/careers"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Notes
              </label>
              <textarea
                name="notes"
                value={applicationData.notes}
                onChange={handleChange}
                rows="5"
                placeholder="Add interview notes, referral details, follow-up reminders..."
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              ></textarea>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/applications")}
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition-all duration-300 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Updating..." : "Update Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditApplication;