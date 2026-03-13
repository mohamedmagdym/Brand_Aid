import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Dashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        console.log("1- Dashboard: fetching registrations");

        const response = await fetch(
          "https://brand-aid-api.vercel.app/api/register",
        );
        const data = await response.json();

        console.log("2- Dashboard: response status", response.status);
        console.log("3- Dashboard: fetched data", data);

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch data");
        }

        setRegistrations(data);
      } catch (err) {
        console.log("4- Dashboard: fetch failed");
        console.log(err);
        setError("Failed to load registrations");
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this registration?",
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      console.log("1- Dashboard: deleting registration", id);

      const response = await fetch(
        `https://brand-aid-api.vercel.app/api/register/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      console.log("2- Dashboard: delete response status", response.status);
      console.log("3- Dashboard: delete response data", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete registration");
      }

      setRegistrations((prev) => prev.filter((item) => item._id !== id));

      console.log("4- Dashboard: registration deleted successfully");
    } catch (err) {
      console.log("5- Dashboard: delete failed");
      console.log(err);
      alert("Failed to delete registration");
    } finally {
      setDeletingId("");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const filteredRegistrations = useMemo(() => {
    return [...registrations]
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .filter((item) => {
        const fullName = `${item.firstName} ${item.lastName}`.toLowerCase();
        const phone = item.phone?.toLowerCase() || "";
        const department = item.department?.toLowerCase() || "";
        const searchValue = search.toLowerCase();

        return (
          fullName.includes(searchValue) ||
          phone.includes(searchValue) ||
          department.includes(searchValue)
        );
      });
  }, [registrations, search]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,182,34,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(242,182,34,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,#0b0b0b,#111111,#171717)]" />

      <div className="relative z-10 px-4 py-6 sm:px-6 md:px-8 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto w-full max-w-7xl"
        >
          <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/[0.05] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
                <img
                  src={logo}
                  alt="Brand Aid Logo"
                  className="h-10 w-10 object-contain"
                />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#f7cf63]">
                  Brand Aid Dashboard
                </p>
                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Event Registrations
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:w-[420px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Total
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {registrations.length}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Limit
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">32</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                  Remaining
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {Math.max(32 - registrations.length, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.05] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Registered Participants
                </h2>
                <p className="mt-1 text-sm text-white/60">
                  View and track all submitted registrations.
                </p>
              </div>

              <div className="w-full md:w-[320px]">
                <input
                  type="text"
                  placeholder="Search by name, phone, or department"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-[#f2b622] focus:ring-2 focus:ring-[#f2b622]/20"
                />
              </div>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center text-white/70">
                Loading registrations...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-400/20 bg-red-400/10 p-6 text-center text-red-200">
                {error}
              </div>
            ) : filteredRegistrations.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center text-white/70">
                No registrations found.
              </div>
            ) : (
              <>
                <div className="hidden overflow-hidden rounded-3xl border border-white/10 md:block">
                  <table className="w-full">
                    <thead className="bg-white/[0.04]">
                      <tr className="text-left text-sm text-white/60">
                        <th className="px-5 py-4 font-medium">No.</th>
                        <th className="px-5 py-4 font-medium">First Name</th>
                        <th className="px-5 py-4 font-medium">Last Name</th>
                        <th className="px-5 py-4 font-medium">Phone</th>
                        <th className="px-5 py-4 font-medium">Department</th>
                        <th className="px-5 py-4 font-medium">Created At</th>
                        <th className="px-5 py-4 font-medium text-center">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRegistrations.map((item, index) => (
                        <tr
                          key={item._id}
                          className="border-t border-white/10 text-sm text-white/85"
                        >
                          <td className="px-5 py-4 font-semibold text-[#f7cf63]">
                            {index + 1}
                          </td>
                          <td className="px-5 py-4">{item.firstName}</td>
                          <td className="px-5 py-4">{item.lastName}</td>
                          <td className="px-5 py-4">{item.phone}</td>
                          <td className="px-5 py-4">{item.department}</td>
                          <td className="px-5 py-4">
                            {item.createdAt ? formatDate(item.createdAt) : "-"}
                          </td>
                          <td className="px-5 py-4 text-center">
                            <button
                              onClick={() => handleDelete(item._id)}
                              disabled={deletingId === item._id}
                              className="rounded-xl bg-red-500/15 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {deletingId === item._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid gap-4 md:hidden">
                  {filteredRegistrations.map((item, index) => (
                    <div
                      key={item._id}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2b622]/15 text-sm font-bold text-[#f7cf63]">
                            {index + 1}
                          </span>
                          <h3 className="text-lg font-semibold text-white">
                            {item.firstName} {item.lastName}
                          </h3>
                        </div>

                        <span className="rounded-full border border-[#f2b622]/25 bg-[#f2b622]/10 px-3 py-1 text-xs text-[#f7cf63]">
                          {item.department}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm text-white/70">
                        <p>
                          <span className="text-white/45">Phone:</span>{" "}
                          {item.phone}
                        </p>
                        <p>
                          <span className="text-white/45">Created At:</span>{" "}
                          {item.createdAt ? formatDate(item.createdAt) : "-"}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id}
                        className="mt-4 w-full rounded-xl bg-red-500/15 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === item._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
