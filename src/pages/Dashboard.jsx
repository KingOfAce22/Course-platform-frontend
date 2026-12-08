/* eslint-disable react-hooks/set-state-in-effect */
// import { useCallback, useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   BookOpen,
//   CheckCircle2,
//   Download,
//   GraduationCap,
//   LibraryBig,
//   RefreshCw,
//   ShoppingBag,
//   UserRound,
//   X,
// } from "lucide-react";

// import api from "../api";
// import { useAuth } from "../context/useAuth";

// function formatDate(value) {
//   if (!value) return "Purchase date unavailable";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) {
//     return "Purchase date unavailable";
//   }

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   }).format(date);
// }

// function formatPrice(price) {
//   const amount = Number(price);

//   if (!Number.isFinite(amount)) return "Price unavailable";

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 2,
//   }).format(amount);
// }

// export default function Dashboard() {
//   const { user } = useAuth();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [downloadingId, setDownloadingId] = useState(null);
//   const [downloadError, setDownloadError] = useState("");
//   const [toast, setToast] = useState(null);

//   const loadCourses = useCallback(async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const response = await api.get("/api/my-courses");

//       setCourses(
//         Array.isArray(response.data) ? response.data : []
//       );
//     } catch (err) {
//       setError(
//         err.response?.status === 401 ||
//           err.response?.status === 403
//           ? "Your session may have expired. Please log in again."
//           : "We couldn't load your purchased courses. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // Load purchased courses.
//   useEffect(() => {
//     loadCourses();
//   }, [loadCourses]);

//   // Display a notification passed from the successful payment flow.
//   useEffect(() => {
//     const incomingToast = location.state?.toast;

//     if (!incomingToast) return;

//     setToast(incomingToast);

//     // Clear navigation state so refreshing doesn't show the toast again.
//     navigate(location.pathname, {
//       replace: true,
//       state: null,
//     });
//   }, [
//     location.key,
//     location.pathname,
//     location.state,
//     navigate,
//   ]);

//   // Automatically dismiss the notification after five seconds.
//   useEffect(() => {
//     if (!toast) return;

//     const timer = window.setTimeout(() => {
//       setToast(null);
//     }, 5000);

//     return () => window.clearTimeout(timer);
//   }, [toast]);

//   const handleDownload = async (course) => {
//     setDownloadingId(course.courseId);
//     setDownloadError("");

//     try {
//       const response = await api.get(
//         `/api/my-courses/${course.courseId}/pdf`,
//         { responseType: "blob" }
//       );

//       // If the server returns an error payload as a blob,
//       // display a useful message instead of downloading it as a PDF.
//       if (
//         response.data?.type?.includes("application/json") ||
//         response.data?.type?.includes("text/")
//       ) {
//         throw new Error(
//           "The server did not return a PDF. Please try again."
//         );
//       }

//       const blobUrl = URL.createObjectURL(response.data);
//       const anchor = document.createElement("a");

//       anchor.href = blobUrl;
//       anchor.download = `${(course.title || "course")
//         .replace(/[\\/:*?"<>|]/g, "-")
//         .trim()}.pdf`;

//       document.body.appendChild(anchor);
//       anchor.click();
//       anchor.remove();

//       window.setTimeout(() => {
//         URL.revokeObjectURL(blobUrl);
//       }, 1000);
//     } catch (err) {
//       setDownloadError(
//         err.response?.status === 401 ||
//           err.response?.status === 403
//           ? "You aren't authorized to download this course. Please sign in again or verify your purchase."
//           : err.response?.status === 404
//           ? "The PDF for this course could not be found."
//           : err.message ||
//             "Download failed. Please try again."
//       );
//     } finally {
//       setDownloadingId(null);
//     }
//   };

//   const firstName =
//     user?.name?.trim().split(/\s+/)[0] || "Learner";

//   return (
//     <main className="min-h-screen bg-slate-50">
//       {/* Payment success toast */}
//       {toast && (
//         <motion.div
//           initial={{ opacity: 0, y: -12, x: 12 }}
//           animate={{ opacity: 1, y: 0, x: 0 }}
//           exit={{ opacity: 0, y: -12 }}
//           role="status"
//           aria-live="polite"
//           className="fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-md items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl sm:right-6"
//         >
//           <CheckCircle2
//             size={25}
//             className="mt-0.5 shrink-0 text-emerald-600"
//           />

//           <div className="min-w-0 flex-1">
//             <p className="font-bold text-slate-900">
//               Payment successful!
//             </p>
//             <p className="mt-1 text-sm leading-5 text-slate-600">
//               You can now download your course PDF from My Learning.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={() => setToast(null)}
//             aria-label="Dismiss notification"
//             className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//           >
//             <X size={18} />
//           </button>
//         </motion.div>
//       )}

//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         {/* Welcome banner */}
//         <motion.section
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="relative overflow-hidden rounded-3xl bg-emerald-950 p-6 text-white sm:p-9"
//         >
//           <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-emerald-700/30 blur-2xl" />

//           <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
//             <div>
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
//                 <GraduationCap size={15} />
//                 Student Dashboard
//               </div>

//               <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
//                 Welcome back, {firstName}!
//               </h1>

//               <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/80 sm:text-base">
//                 Your learning journey continues here. Pick up a
//                 purchased course or explore something new.
//               </p>
//             </div>

//             <Link
//               to="/courses"
//               className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300"
//             >
//               Explore courses
//               <ArrowRight size={17} />
//             </Link>
//           </div>
//         </motion.section>

//         {/* Overview cards */}
//         <section className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//           <div className="rounded-2xl border border-slate-200 bg-white p-5">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Purchased courses
//               </p>
//               <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
//                 <BookOpen size={20} />
//               </span>
//             </div>

//             <p className="mt-4 text-3xl font-bold text-slate-900">
//               {loading ? "—" : courses.length}
//             </p>

//             <p className="mt-1 text-sm text-slate-500">
//               Courses available in your library
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-5">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Learning library
//               </p>
//               <span className="rounded-xl bg-sky-50 p-2.5 text-sky-700">
//                 <LibraryBig size={20} />
//               </span>
//             </div>

//             <p className="mt-4 text-xl font-bold text-slate-900">
//               My courses
//             </p>

//             <p className="mt-1 text-sm text-slate-500">
//               Access your purchased learning materials
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-5">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-slate-500">
//                 Account
//               </p>
//               <span className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
//                 <UserRound size={20} />
//               </span>
//             </div>

//             <p className="mt-4 truncate text-xl font-bold text-slate-900">
//               {user?.name || "Your profile"}
//             </p>

//             <Link
//               to="/profile"
//               className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800"
//             >
//               Manage profile
//               <ArrowRight size={14} />
//             </Link>
//           </div>
//         </section>

//         {/* Purchased courses */}
//         <section className="mt-10">
//           <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
//             <div>
//               <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
//                 Your library
//               </p>

//               <h2 className="mt-1 text-2xl font-bold text-slate-900">
//                 My Learning
//               </h2>

//               <p className="mt-1 text-sm text-slate-500">
//                 Courses you've purchased through BizUpgrade.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={loadCourses}
//               disabled={loading}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
//             >
//               <RefreshCw
//                 size={15}
//                 className={loading ? "animate-spin" : ""}
//               />
//               Refresh
//             </button>
//           </div>

//           {downloadError && (
//             <div
//               role="alert"
//               className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
//             >
//               <p>{downloadError}</p>
//               <button
//                 type="button"
//                 onClick={() => setDownloadError("")}
//                 aria-label="Dismiss download error"
//                 className="shrink-0 rounded p-1 hover:bg-rose-100"
//               >
//                 <X size={16} />
//               </button>
//             </div>
//           )}

//           {error && (
//             <div
//               role="alert"
//               className="rounded-2xl border border-rose-200 bg-rose-50 p-6"
//             >
//               <p className="font-semibold text-rose-800">
//                 Unable to load your learning library
//               </p>

//               <p className="mt-1 text-sm text-rose-700">
//                 {error}
//               </p>

//               <button
//                 type="button"
//                 onClick={loadCourses}
//                 className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800"
//               >
//                 Try again
//               </button>
//             </div>
//           )}

//           {loading && (
//             <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
//               {[1, 2, 3].map((item) => (
//                 <div
//                   key={item}
//                   className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
//                 >
//                   <div className="h-12 w-12 rounded-xl bg-slate-200" />
//                   <div className="mt-5 h-5 w-3/4 rounded bg-slate-200" />
//                   <div className="mt-3 h-4 w-full rounded bg-slate-100" />
//                   <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
//                   <div className="mt-6 h-10 rounded-xl bg-slate-200" />
//                 </div>
//               ))}
//             </div>
//           )}

//           {!loading && !error && courses.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
//                 <ShoppingBag size={26} />
//               </div>

//               <h3 className="mt-4 text-lg font-bold text-slate-900">
//                 Your learning journey starts here
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
//                 You haven't purchased any courses yet. Explore the
//                 catalog and find a course that interests you.
//               </p>

//               <Link
//                 to="/courses"
//                 className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//               >
//                 Browse courses
//                 <ArrowRight size={16} />
//               </Link>
//             </div>
//           )}

//           {!loading && !error && courses.length > 0 && (
//             <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
//               {courses.map((course) => (
//                 <motion.article
//                   key={course.courseId}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                       <BookOpen size={23} />
//                     </div>

//                     <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
//                       Purchased
//                     </span>
//                   </div>

//                   <h3 className="mt-5 text-lg font-bold leading-6 text-slate-900">
//                     {course.title}
//                   </h3>

//                   <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-500">
//                     {course.description ||
//                       "Explore the material in this course."}
//                   </p>

//                   <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
//                     <div>
//                       <p className="text-xs text-slate-500">
//                         Purchased on
//                       </p>

//                       <p className="mt-1 text-sm font-medium text-slate-700">
//                         {formatDate(course.purchasedAt)}
//                       </p>
//                     </div>

//                     <p className="text-sm font-bold text-slate-900">
//                       {formatPrice(course.price)}
//                     </p>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => handleDownload(course)}
//                     disabled={downloadingId === course.courseId}
//                     className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     <Download size={17} />

//                     {downloadingId === course.courseId
//                       ? "Preparing download..."
//                       : "Download course PDF"}
//                   </button>

//                   <Link
//                     to={`/courses/${course.courseId}`}
//                     className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//                   >
//                     View course details
//                     <ArrowRight size={16} />
//                   </Link>
//                 </motion.article>
//               ))}
//             </div>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }


import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  FileText,
  LibraryBig,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

import api from "../api";
import { useAuth } from "../context/useAuth";

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

const formatPrice = (price) => {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price unavailable";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

const growthLevers = [
  {
    number: "01",
    title: "More customers",
    description: "Reach the right audience for your offer.",
    icon: Target,
  },
  {
    number: "02",
    title: "Better conversion",
    description: "Help more prospects become customers.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Higher order value",
    description: "Increase the value of each transaction.",
    icon: Wallet,
  },
  {
    number: "04",
    title: "Repeat purchases",
    description: "Build stronger customer relationships.",
    icon: RefreshCw,
  },
  {
    number: "05",
    title: "Better profitability",
    description: "Focus on profit, not revenue alone.",
    icon: BriefcaseBusiness,
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);
  const [downloadError, setDownloadError] = useState("");
  const [toast, setToast] = useState(null);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/my-courses");
      setCourses(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.status === 401 || err.response?.status === 403
          ? "Your session may have expired. Please sign in again."
          : "We couldn't load your purchased resources. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    const incomingToast = location.state?.toast;
    if (!incomingToast) return;

    setToast(incomingToast);

    navigate(location.pathname, {
      replace: true,
      state: null,
    });
  }, [location.key, location.pathname, location.state, navigate]);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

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
        throw new Error("The server did not return a PDF. Please try again.");
      }

      const blobUrl = URL.createObjectURL(response.data);
      const anchor = document.createElement("a");

      anchor.href = blobUrl;
      anchor.download = `${(course.title || "resource")
        .replace(/[\\/:*?"<>|]/g, "-")
        .trim()}.pdf`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      setDownloadError(
        err.response?.status === 401 || err.response?.status === 403
          ? "You aren't authorized to download this resource. Please sign in again or verify your purchase."
          : err.response?.status === 404
          ? "The PDF for this resource could not be found."
          : err.message || "Download failed. Please try again."
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";
  const previewCourses = courses.slice(0, 3);

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* Payment notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            aria-live="polite"
            className="fixed right-4 top-5 z-[100] flex w-[calc(100%-2rem)] max-w-md items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl sm:right-6"
          >
            <CheckCircle2
              size={24}
              className="mt-0.5 shrink-0 text-emerald-600"
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-900">Payment successful!</p>
              <p className="mt-1 text-sm leading-5 text-slate-600">
                Your purchase is ready. Visit My Learning to access your PDF.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* Main welcome panel */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative isolate overflow-hidden rounded-[28px] bg-[#102650] p-6 text-white shadow-sm sm:p-9 lg:p-11"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 -z-10 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="grid gap-9 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                <Sparkles size={14} />
                PRACTICAL BUSINESS GROWTH
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Welcome back, {firstName}.
                <span className="mt-1 block text-emerald-300">
                  Let’s grow smarter.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Build a stronger business with practical resources designed to
                help you improve sales, understand profitability and make
                better decisions.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/my-learning"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-[#102650] transition hover:bg-emerald-300"
                >
                  Open my resources
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore resources
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>

            {/* Brand feature panel */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400 text-[#102650]">
                  <TrendingUp size={25} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-200">
                    BIZUPGRADE GUIDE
                  </p>
                  <p className="mt-1 font-bold text-white">
                    Sales without overspending
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-300">
                Explore five practical levers for business growth, from
                attracting customers to improving profitability.
              </p>

              <div className="mt-5 border-t border-white/15 pt-4">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-200">
                  <CheckCircle2 size={16} />
                  Practical, action-oriented learning
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Access the full guide from your purchased resources when
                  available in your library.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Account overview */}
        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <motion.article
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                My resources
              </span>
              <span className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <LibraryBig size={21} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-[#102650]">
              {loading ? "—" : error ? "—" : courses.length}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Purchased resources in your library
            </p>
            <Link
              to="/my-learning"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              View my learning <ArrowRight size={15} />
            </Link>
          </motion.article>

          <motion.article
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Learning library
              </span>
              <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <BookOpen size={21} />
              </span>
            </div>
            <p className="mt-4 text-xl font-bold text-[#102650]">
              Learn and apply
            </p>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Revisit your materials and turn useful ideas into action.
            </p>
            <Link
              to="/my-learning"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Open library <ArrowRight size={15} />
            </Link>
          </motion.article>

          <motion.article
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                Your account
              </span>
              <span className="rounded-xl bg-violet-50 p-3 text-violet-700">
                <UserRound size={21} />
              </span>
            </div>
            <p className="mt-4 truncate text-xl font-bold text-[#102650]">
              {user?.name || "Your profile"}
            </p>
            <p className="mt-1 truncate text-sm text-slate-500">
              {user?.email || "Manage your account details"}
            </p>
            <Link
              to="/profile"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Manage profile <ArrowRight size={15} />
            </Link>
          </motion.article>
        </section>

        {/* BIZUPGRADE framework */}
        <section className="mt-10">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              THE BIZUPGRADE APPROACH
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102650]">
              Five levers for business growth
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Use these areas as a starting point to identify where your
              business could improve.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {growthLevers.map((lever, index) => {
              const Icon = lever.icon;

              return (
                <motion.article
                  key={lever.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:border-emerald-200 hover:shadow-sm sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-emerald-700">
                      {lever.number}
                    </span>
                    <Icon size={20} className="text-[#102650]" />
                  </div>
                  <h3 className="mt-5 text-sm font-bold text-[#102650]">
                    {lever.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {lever.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Purchased resource preview */}
        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                YOUR LIBRARY
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#102650]">
                Pick up where you left off
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Your purchased resources, ready when you need them.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={loadCourses}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={15}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
              <Link
                to="/my-learning"
                className="inline-flex items-center gap-2 rounded-xl bg-[#102650] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193866]"
              >
                View all <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {downloadError && (
            <div
              role="alert"
              className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              <p>{downloadError}</p>
              <button
                type="button"
                onClick={() => setDownloadError("")}
                aria-label="Dismiss download error"
                className="shrink-0 rounded p-1 hover:bg-rose-100"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50 p-6"
            >
              <p className="font-bold text-rose-800">
                Unable to load your resources
              </p>
              <p className="mt-2 text-sm text-rose-700">{error}</p>
              <button
                type="button"
                onClick={loadCourses}
                className="mt-4 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-800"
              >
                Try again
              </button>
            </div>
          )}

          {loading && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="h-11 w-11 rounded-xl bg-slate-200" />
                  <div className="mt-5 h-5 w-3/4 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                  <div className="mt-2 h-4 w-2/3 rounded bg-slate-100" />
                  <div className="mt-6 h-10 rounded-xl bg-slate-200" />
                </div>
              ))}
            </div>
          )}

          {!loading && !error && courses.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center sm:py-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <ShoppingBag size={25} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#102650]">
                Your library starts here
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                You haven't purchased any resources yet. Explore the BIZUPGRADE
                collection to find practical material for your business.
              </p>
              <Link
                to="/courses"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                Explore resources <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {!loading && !error && previewCourses.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {previewCourses.map((course, index) => (
                <motion.article
                  key={course.courseId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <FileText size={21} />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 size={13} />
                      Purchased
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold leading-6 text-[#102650]">
                    {course.title || "Business resource"}
                  </h3>

                  <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-500">
                    {course.description ||
                      "Your purchased resource is available in your learning library."}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">Purchased on</p>
                      <p className="mt-1 text-sm font-medium text-slate-700">
                        {formatDate(course.purchasedAt)}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-[#102650]">
                      {formatPrice(course.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownload(course)}
                    disabled={downloadingId === course.courseId}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#102650] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#193866] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Download size={16} />
                    {downloadingId === course.courseId
                      ? "Preparing download..."
                      : "Download PDF"}
                  </button>

                  <Link
                    to={`/courses/${course.courseId}`}
                    className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View details <ArrowRight size={15} />
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </section>

        {/* Closing prompt */}
        <section className="mt-8 flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
              <Target size={21} />
            </div>
            <div>
              <h2 className="font-bold text-[#102650]">
                Ready for your next business insight?
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Explore resources and choose one practical idea to put into
                action.
              </p>
            </div>
          </div>
          <Link
            to="/courses"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            Browse resources <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}
