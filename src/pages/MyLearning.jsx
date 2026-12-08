/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Download,
  RefreshCw,
  ShoppingBag,
  CalendarDays,
  LibraryBig,
} from "lucide-react";
import api from "../api";

function formatDate(value) {
  if (!value) return "Purchase date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Purchase date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatPrice(price) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price unavailable";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function MyLearning() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadError, setDownloadError] = useState("");

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/my-courses");

      setCourses(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setError(
        err.response?.status === 401 ||
          err.response?.status === 403
          ? "Your session may have expired. Please log in again."
          : "We couldn't load your purchased courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const handleDownload = async (course) => {
    setDownloadingId(course.courseId);
    setDownloadError("");

    try {
      const response = await api.get(
        `/api/my-courses/${course.courseId}/pdf`,
        { responseType: "blob" }
      );

      if (
        response.data?.type?.includes("application/json") ||
        response.data?.type?.includes("text/")
      ) {
        throw new Error(
          "The server did not return a PDF. Please try again."
        );
      }

      const blobUrl = URL.createObjectURL(response.data);
      const anchor = document.createElement("a");

      anchor.href = blobUrl;
      anchor.download = `${(course.title || "course")
        .replace(/[\\/:*?"<>|]/g, "-")
        .trim()}.pdf`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      setDownloadError(
        err.response?.status === 401 ||
          err.response?.status === 403
          ? "You aren't authorized to download this course. Please sign in again or verify your purchase."
          : err.response?.status === 404
            ? "The PDF for this course could not be found."
            : err.message || "Download failed. Please try again."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl bg-emerald-950 p-6 text-white sm:p-9">
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-emerald-700/30 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
              <LibraryBig size={15} />
              YOUR LEARNING LIBRARY
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Learning
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/80 sm:text-base">
              Access your purchased courses and download your learning materials whenever you need them.
            </p>
          </div>

          <Link
            to="/courses"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300"
          >
            Explore courses
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="mt-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
              Your library
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Purchased courses
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Loading your courses..."
                : `${courses.length} course${courses.length === 1 ? "" : "s"} in your library`}
            </p>
          </div>

          <button
            type="button"
            onClick={loadCourses}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {downloadError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
          >
            {downloadError}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-6"
          >
            <p className="font-semibold text-rose-800">
              Unable to load your learning library
            </p>
            <p className="mt-1 text-sm text-rose-700">{error}</p>
            <button
              type="button"
              onClick={loadCourses}
              className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
            >
              Try again
            </button>
          </div>
        )}

        {loading && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="mt-5 h-5 w-3/4 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
                <div className="mt-6 h-10 rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {!loading && !error && courses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <ShoppingBag size={26} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Your learning journey starts here
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You haven't purchased any courses yet. Browse the catalog and find a course that interests you.
            </p>

            <Link
              to="/courses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Browse courses
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {!loading && !error && courses.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <motion.article
                key={course.courseId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <BookOpen size={23} />
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Purchased
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-6 text-slate-900">
                  {course.title}
                </h3>

                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-500">
                  {course.description ||
                    "Explore the material in this course."}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <CalendarDays size={13} />
                      Purchased on
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {formatDate(course.purchasedAt)}
                    </p>
                  </div>

                  <p className="text-sm font-bold text-slate-900">
                    {formatPrice(course.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(course)}
                  disabled={downloadingId === course.courseId}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Download size={17} />
                  {downloadingId === course.courseId
                    ? "Preparing download..."
                    : "Download course PDF"}
                </button>

                <Link
                  to={`/courses/${course.courseId}`}
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  View course details
                  <ArrowRight size={16} />
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
