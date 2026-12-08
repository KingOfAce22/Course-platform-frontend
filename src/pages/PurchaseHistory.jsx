/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ReceiptText,
  BookOpen,
  Clock3,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
import api from "../api";

function formatAmount(amountInPaise) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format((amountInPaise ?? 0) / 100);
}

function formatDate(dateValue) {
  if (!dateValue) return "—";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function StatusBadge({ status }) {
  const normalizedStatus = (status || "UNKNOWN").toUpperCase();

  const styles = {
    PAID: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    CREATED: "bg-amber-50 text-amber-700 ring-amber-600/20",
    FAILED: "bg-red-50 text-red-700 ring-red-600/20",
    REFUNDED: "bg-slate-100 text-slate-700 ring-slate-500/20",
  };

  const Icon =
    normalizedStatus === "PAID"
      ? CheckCircle2
      : normalizedStatus === "CREATED"
        ? Clock3
        : AlertCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[normalizedStatus] ||
        "bg-slate-100 text-slate-600 ring-slate-500/20"
      }`}
    >
      <Icon size={13} />
      {normalizedStatus}
    </span>
  );
}

export default function PurchaseHistory() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadHistory() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/purchase-history");
      setTransactions(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your purchase history. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  const completedTransactions = transactions.filter(
    (item) => item.status?.toUpperCase() === "PAID"
  );

  const totalPaidInPaise = completedTransactions.reduce(
    (total, item) => total + (item.amountInPaise || 0),
    0
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <ReceiptText size={17} />
              Your account
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-emerald-950">
              Purchase History
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Review your course orders and payment details.
            </p>
          </div>

          <button
            type="button"
            onClick={loadHistory}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {!loading && !error && (
          <section className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Successful payments
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-950">
                {completedTransactions.length}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Total successfully paid
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-950">
                {formatAmount(totalPaidInPaise)}
              </p>
            </div>
          </section>
        )}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
            <h2 className="font-semibold text-slate-900">
              Transactions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your most recent orders appear first.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <RefreshCw
                size={28}
                className="animate-spin text-emerald-700"
              />
              <p className="mt-4 text-sm text-slate-600">
                Loading your transactions...
              </p>
            </div>
          ) : error ? (
            <div className="px-6 py-14 text-center">
              <AlertCircle
                size={30}
                className="mx-auto text-red-500"
              />
              <p className="mt-3 font-medium text-slate-900">
                Could not load purchase history
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                {error}
              </p>
              <button
                type="button"
                onClick={loadHistory}
                className="mt-5 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
              >
                Try again
              </button>
            </div>
          ) : transactions.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                <ReceiptText size={27} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                No transactions yet
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Your course orders will appear here when you make a purchase.
              </p>
              <Link
                to="/courses"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
              >
                Explore courses
                <ArrowUpRight size={16} />
              </Link>
            </div>
          ) : (
            <>
              {/* Mobile transaction cards */}
              <div className="divide-y divide-slate-200 md:hidden">
                {transactions.map((item) => (
                  <article key={item.razorpayOrderId} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900">
                          {item.courseTitle}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>

                    <p className="mt-4 text-xl font-bold text-emerald-950">
                      {formatAmount(item.amountInPaise)}
                    </p>

                    <div className="mt-4 space-y-2 text-xs text-slate-600">
                      <p className="break-all">
                        <span className="font-semibold text-slate-700">
                          Order ID:{" "}
                        </span>
                        {item.razorpayOrderId}
                      </p>
                      <p className="break-all">
                        <span className="font-semibold text-slate-700">
                          Payment ID:{" "}
                        </span>
                        {item.razorpayPaymentId || "Not available"}
                      </p>
                    </div>

                    {item.status?.toUpperCase() === "PAID" && (
                      <Link
                        to="/my-learning"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
                      >
                        <BookOpen size={16} />
                        Go to My Learning
                        <ArrowUpRight size={15} />
                      </Link>
                    )}
                  </article>
                ))}
              </div>

              {/* Desktop transaction table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Course</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Payment ID</th>
                      <th className="px-6 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    {transactions.map((item) => (
                      <tr
                        key={item.razorpayOrderId}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-5">
                          <p className="font-semibold text-slate-900">
                            {item.courseTitle}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Order: {item.razorpayOrderId}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-6 py-5 text-slate-600">
                          {formatDate(item.createdAt)}
                        </td>

                        <td className="whitespace-nowrap px-6 py-5 font-semibold text-slate-900">
                          {formatAmount(item.amountInPaise)}
                        </td>

                        <td className="px-6 py-5">
                          <StatusBadge status={item.status} />
                        </td>

                        <td className="max-w-48 break-all px-6 py-5 text-xs text-slate-600">
                          {item.razorpayPaymentId || "Not available"}
                        </td>

                        <td className="whitespace-nowrap px-6 py-5">
                          {item.status?.toUpperCase() === "PAID" ? (
                            <Link
                              to="/my-learning"
                              className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 hover:text-emerald-950"
                            >
                              My Learning
                              <ArrowUpRight size={15} />
                            </Link>
                          ) : (
                            <span className="text-slate-400">
                              No access yet
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
