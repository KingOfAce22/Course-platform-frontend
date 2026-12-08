
// import { useEffect, useMemo, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   BookOpen,
//   Search,
//   Sparkles,
// } from "lucide-react";
// import { fetchCourses } from "../store/slices/courseSlice";

// export default function Courses() {
//   const dispatch = useDispatch();

//   const { items: courses, loading, error } = useSelector(
//     (state) => state.courses
//   );

//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     dispatch(fetchCourses());
//   }, [dispatch]);

//   const filteredCourses = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     if (!query) return courses;

//     return courses.filter((course) =>
//       `${course.title} ${course.description}`
//         .toLowerCase()
//         .includes(query)
//     );
//   }, [courses, search]);

//   return (
//     <main className="min-h-screen bg-slate-50">
//       <section className="relative overflow-hidden bg-emerald-950">
//         <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//           <motion.div
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="max-w-3xl"
//           >
//             <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-200 sm:text-sm">
//               <Sparkles size={15} />
//               Learn something meaningful
//             </div>

//             <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
//               Find the skills that
//               <span className="block text-emerald-300">
//                 move you forward.
//               </span>
//             </h1>

//             <p className="mt-5 max-w-xl text-base leading-7 text-emerald-100/75 sm:text-lg">
//               Explore practical courses, learn at your own pace,
//               and take the next step in your learning journey.
//             </p>

//             <div className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-white/15 bg-white p-2 shadow-2xl shadow-black/10">
//               <Search
//                 className="ml-3 shrink-0 text-slate-400"
//                 size={21}
//               />

//               <input
//                 type="search"
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search courses..."
//                 aria-label="Search courses"
//                 className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
//               />

//               <button
//                 type="button"
//                 onClick={() => dispatch(fetchCourses())}
//                 className="rounded-xl bg-emerald-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//               >
//                 <span className="sm:hidden">Refresh</span>
//                 <span className="hidden sm:inline">Refresh courses</span>
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
//         <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
//               Your next opportunity
//             </p>
//             <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
//               Explore our courses
//             </h2>
//             <p className="mt-2 text-sm text-slate-600 sm:text-base">
//               Discover something new and start learning today.
//             </p>
//           </div>

//           {!loading && !error && (
//             <p className="text-sm font-medium text-slate-500">
//               {filteredCourses.length}{" "}
//               {filteredCourses.length === 1 ? "course" : "courses"}
//             </p>
//           )}
//         </div>

//         {loading && (
//           <div
//             role="status"
//             className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
//           >
//             {[1, 2, 3].map((item) => (
//               <div
//                 key={item}
//                 className="animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white p-6"
//               >
//                 <div className="h-12 w-12 rounded-2xl bg-slate-200" />
//                 <div className="mt-6 h-5 w-3/4 rounded bg-slate-200" />
//                 <div className="mt-3 h-4 w-full rounded bg-slate-100" />
//                 <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
//                 <div className="mt-8 h-10 rounded-xl bg-slate-200" />
//                 <span className="sr-only">Loading courses...</span>
//               </div>
//             ))}
//           </div>
//         )}

//         {!loading && error && (
//           <div
//             role="alert"
//             className="rounded-2xl border border-red-200 bg-red-50 p-6"
//           >
//             <h3 className="font-bold text-red-900">
//               We couldn't load the courses
//             </h3>
//             <p className="mt-2 text-sm text-red-700">{error}</p>
//             <button
//               type="button"
//               onClick={() => dispatch(fetchCourses())}
//               className="mt-4 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
//             >
//               Try again
//             </button>
//           </div>
//         )}

//         {!loading && !error && filteredCourses.length === 0 && (
//           <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
//             <BookOpen
//               size={34}
//               className="mx-auto text-emerald-700"
//             />
//             <h3 className="mt-4 text-xl font-bold text-slate-900">
//               {courses.length === 0
//                 ? "Courses are coming soon"
//                 : "No matching courses"}
//             </h3>
//             <p className="mt-2 text-sm text-slate-600">
//               {courses.length === 0
//                 ? "Check back soon for new learning opportunities."
//                 : "Try searching with a different title or keyword."}
//             </p>
//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 className="mt-5 font-semibold text-emerald-700 hover:text-emerald-900"
//               >
//                 Clear search
//               </button>
//             )}
//           </div>
//         )}

//         {!loading && !error && filteredCourses.length > 0 && (
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {filteredCourses.map((course, index) => (
//               <motion.article
//                 key={course.id}
//                 initial={{ opacity: 0, y: 18 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.4, delay: index * 0.08 }}
//                 whileHover={{ y: -5 }}
//                 className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-emerald-950/5"
//               >
//                 <div className="relative overflow-hidden bg-gradient-to-br from-emerald-950 to-emerald-800 p-6 sm:p-7">
//                   <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/10" />
//                   <div className="absolute -right-2 -top-4 h-24 w-24 rounded-full border border-white/10" />

//                   <div className="relative flex items-start justify-between gap-3">
//                     <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-emerald-200 ring-1 ring-white/10">
//                       <BookOpen size={27} />
//                     </div>

//                     <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">
//                       Online course
//                     </span>
//                   </div>

//                   <h3 className="relative mt-7 line-clamp-2 text-xl font-bold leading-snug text-white sm:text-2xl">
//                     {course.title}
//                   </h3>
//                 </div>

//                 <div className="flex flex-1 flex-col p-6">
//                   <p className="line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
//                     {course.description || "Explore this course and start learning new skills."}
//                   </p>

//                   <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
//                     <div>
//                       <p className="text-xs font-medium text-slate-500">
//                         Course price
//                       </p>
//                       <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
//                         {new Intl.NumberFormat("en-IN", {
//                           style: "currency",
//                           currency: "INR",
//                           maximumFractionDigits: 2,
//                         }).format(Number(course.price))}
//                       </p>
//                     </div>

//                     <Link
//                       to={`/courses/${course.id}`}
//                       className="inline-flex items-center gap-2 rounded-xl bg-emerald-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//                     >
//                       View
//                       <ArrowRight
//                         size={16}
//                         className="transition-transform group-hover:translate-x-1"
//                       />
//                     </Link>
//                   </div>
//                 </div>
//               </motion.article>
//             ))}
//           </div>
//         )}
//       </section>
//     </main>
//   );
// }



import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  Target,
  ShoppingBag,
  Wallet,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { fetchCourses } from "../store/slices/courseSlice";

const growthLevers = [
  {
    icon: Users,
    title: "More customers",
    detail: "Reach new buyers through practical, low-cost channels.",
  },
  {
    icon: Target,
    title: "Better conversion",
    detail: "Turn more enquiries into paying customers.",
  },
  {
    icon: TrendingUp,
    title: "Higher order value",
    detail: "Increase the value of each purchase.",
  },
  {
    icon: RefreshCw,
    title: "Repeat purchases",
    detail: "Give existing customers reasons to return.",
  },
  {
    icon: Wallet,
    title: "Better profitability",
    detail: "Protect margins and manage costs.",
  },
];

const resources = [
  "Practical worksheets",
  "Action steps and checklists",
  "Business formulas and trackers",
];

function formatPrice(price) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price unavailable";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function Courses() {
  const dispatch = useDispatch();

  const {
    items: courses = [],
    loading,
    error,
  } = useSelector((state) => state.courses);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return courses;

    return courses.filter((course) =>
      `${course.title || ""} ${course.description || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [courses, search]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* BIZUPGRADE hero */}
      <section className="relative overflow-hidden bg-[#102650] text-white">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-16 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100 sm:text-sm">
              <Sparkles size={15} />
              BIZUPGRADE Business Resources
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Learn less.
              <span className="block text-emerald-300">
                Implement more.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Discover practical resources to increase sales without
              increasing your budget. Improve customer conversion, grow
              repeat business, control costs, and focus on what makes
              your business more profitable.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#catalogue"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-bold text-[#102650] transition hover:bg-emerald-300"
              >
                Explore resources
                <ArrowRight size={18} />
              </a>

              <Link
                to="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Create an account
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {resources.map((resource) => (
                <span
                  key={resource}
                  className="inline-flex items-center gap-2 text-sm text-blue-100/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {resource}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Editorial product preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="rotate-1 rounded-3xl border border-white/15 bg-white p-3 shadow-2xl shadow-black/20">
              <div className="relative overflow-hidden rounded-2xl bg-[#102650] p-6 sm:p-8">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

                <div className="relative">
                  <p className="text-xs font-extrabold tracking-[0.25em] text-emerald-300">
                    BIZUPGRADE
                  </p>

                  <div className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                    A practical business playbook
                  </div>

                  <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                    HOW TO
                    <br />
                    INCREASE SALES
                    <br />
                    WITHOUT INCREASING
                    <br />
                    YOUR BUDGET
                  </h2>

                  <p className="mt-5 text-sm leading-6 text-blue-100/80">
                    A step-by-step system for small-business owners.
                  </p>

                  <div className="mt-8 border-t border-white/15 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-[#102650]">
                        <BookOpen size={22} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">
                          Practical. Focused. Actionable.
                        </p>
                        <p className="mt-1 text-xs text-blue-200">
                          Worksheets · Checklists · Templates
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-blue-100/70">
              <TrendingUp size={17} className="text-emerald-300" />
              Focus on profitable, measurable growth
            </div>
          </motion.div>
        </div>
      </section>

      {/* Growth framework */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              The growth framework
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102650] sm:text-4xl">
              Five levers. One stronger business.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Explore the five areas of growth covered in the BIZUPGRADE
              playbook.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {growthLevers.map((lever, index) => {
              const Icon = lever.icon;

              return (
                <motion.div
                  key={lever.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-emerald-200 hover:bg-emerald-50/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-4 font-bold text-[#102650]">
                    {lever.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {lever.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section
        id="catalogue"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            The BIZUPGRADE collection
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#102650] sm:text-4xl">
            Practical tools for business growth
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Explore available guides and learning resources. Choose a
            resource, review its details, and find the next practical step
            for your business.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
            <Search size={20} className="shrink-0 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search guides and resources..."
              aria-label="Search guides and resources"
              className="min-w-0 flex-1 bg-transparent py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => dispatch(fetchCourses())}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh catalogue
          </button>
        </div>

        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-[#102650]">
              Available resources
            </h3>
            {!loading && !error && (
              <p className="mt-1 text-sm text-slate-500">
                {filteredCourses.length}{" "}
                {filteredCourses.length === 1 ? "resource" : "resources"}
                {search ? " matching your search" : " available"}
              </p>
            )}
          </div>
        </div>

        {loading && (
          <div
            role="status"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="mt-6 h-5 w-3/4 rounded bg-slate-200" />
                <div className="mt-3 h-4 rounded bg-slate-100" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
                <div className="mt-7 h-10 rounded-xl bg-slate-200" />
              </div>
            ))}
            <span className="sr-only">Loading resources...</span>
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6"
          >
            <h3 className="font-bold text-red-900">
              We couldn't load the resources
            </h3>
            <p className="mt-2 text-sm text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => dispatch(fetchCourses())}
              className="mt-4 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filteredCourses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <ShoppingBag
              size={34}
              className="mx-auto text-emerald-700"
            />
            <h3 className="mt-4 text-xl font-bold text-[#102650]">
              {courses.length === 0
                ? "Resources are coming soon"
                : "No matching resources"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {courses.length === 0
                ? "New BIZUPGRADE resources will appear here when published."
                : "Try another keyword or clear your search."}
            </p>
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 font-semibold text-emerald-700 hover:text-emerald-900"
              >
                Clear search
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredCourses.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course, index) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative overflow-hidden bg-[#102650] p-6 sm:p-7">
                  <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/10" />
                  <div className="absolute -right-2 -top-4 h-24 w-24 rounded-full border border-white/10" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-[#102650]">
                      <BookOpen size={24} />
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                      Digital resource
                    </span>
                  </div>

                  <h3 className="relative mt-7 line-clamp-2 text-xl font-bold leading-snug text-white sm:text-2xl">
                    {course.title}
                  </h3>

                  <p className="relative mt-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    BIZUPGRADE collection
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="line-clamp-4 min-h-[6rem] text-sm leading-6 text-slate-600">
                    {course.description ||
                      "Explore this resource and discover practical ideas to support your business growth."}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Practical learning", "Action-focused"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-slate-100 pt-5">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">
                        Price
                      </p>
                      <p className="mt-1 text-xl font-extrabold tracking-tight text-[#102650]">
                        {formatPrice(course.price)}
                      </p>
                    </div>

                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#102650] px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                      View details
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Practical implementation */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Learn less. Implement more.
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#102650] sm:text-3xl">
              Don't just read about growth. Work on it.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Choose a resource, identify one business improvement, measure
              your starting point, and put a practical action into practice.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Get started
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

