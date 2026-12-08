
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CircleDollarSign,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import api from "../../api";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api
      .get("/api/courses")
      .then((response) => {
        if (active) {
          setCourses(
            Array.isArray(response.data) ? response.data : []
          );
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load courses. Please try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: "Total courses",
      value: loading ? "—" : courses.length,
      icon: BookOpen,
      description: "Courses in your catalog",
      color: "bg-emerald-50 text-emerald-800",
    },
    {
      label: "Transactions",
      value: "—",
      icon: ReceiptText,
      description: "Connect payment records next",
      color: "bg-blue-50 text-blue-800",
    },
    {
      label: "Total revenue",
      value: "—",
      icon: CircleDollarSign,
      description: "Based on verified payments",
      color: "bg-violet-50 text-violet-800",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-emerald-700">
          Overview
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Admin dashboard
        </h1>
        <p className="mt-2 text-slate-500">
          Manage courses and monitor your learning platform.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-bold">
                    {stat.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-emerald-800">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">
                Course management
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold">
              Manage your course catalog
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Add new courses, update descriptions and prices, upload
              course PDFs, or remove courses you no longer offer.
            </p>
          </div>

          <Link
            to="/admin/courses"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            Manage courses
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Recent courses</h2>
            <p className="mt-1 text-sm text-slate-500">
              Your current catalog
            </p>
          </div>
          <Link
            to="/admin/courses"
            className="text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            View all
          </Link>
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {loading ? (
            <p className="py-6 text-sm text-slate-500">
              Loading courses...
            </p>
          ) : courses.length === 0 ? (
            <p className="py-6 text-sm text-slate-500">
              No courses found. Add your first course to get started.
            </p>
          ) : (
            courses.slice(0, 5).map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {course.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Course #{course.id}
                  </p>
                </div>
                <p className="shrink-0 font-semibold">
                  ₹{Number(course.price).toLocaleString("en-IN")}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
