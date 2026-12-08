// /* eslint-disable react-hooks/set-state-in-effect */

// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowLeft,
//   BookOpen,
//   CheckCircle2,
//   Clock3,
//   GraduationCap,
//   ShieldCheck,
//   ShoppingCart,
//   AlertCircle,
//   RefreshCw,
// } from "lucide-react";

// import { fetch_retry_get } from "../apiManager";

// export default function CourseDetails() {
//   const { id } = useParams();

//   const [course, setCourse] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     const loadCourse = async () => {
//       setLoading(true);
//       setError("");
//       setCourse(null);

//       try {
//         const response = await fetch_retry_get(`/api/courses/${id}`);

//         if (!cancelled) {
//           setCourse(response.data);
//         }
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err.response?.data?.message ||
//               "Unable to load this course. Please try again."
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     };

//     if (id) {
//       loadCourse();
//     } else {
//       setError("Invalid course ID.");
//       setLoading(false);
//     }

//     return () => {
//       cancelled = true;
//     };
//   }, [id]);

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-slate-50 px-4 py-16">
//         <div className="mx-auto max-w-7xl animate-pulse space-y-6">
//           <div className="h-5 w-32 rounded bg-slate-200" />
//           <div className="h-12 max-w-xl rounded-lg bg-slate-200" />
//           <div className="h-5 max-w-2xl rounded bg-slate-200" />
//           <div className="grid gap-8 pt-8 lg:grid-cols-[1.5fr_0.8fr]">
//             <div className="h-72 rounded-3xl bg-slate-200" />
//             <div className="h-96 rounded-3xl bg-slate-200" />
//           </div>
//         </div>
//       </main>
//     );
//   }

//   if (error || !course) {
//     return (
//       <main className="flex min-h-[65vh] items-center justify-center px-4 py-16">
//         <div className="max-w-md text-center">
//           <AlertCircle className="mx-auto h-12 w-12 text-rose-500" />
//           <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
//             Course unavailable
//           </h1>
//           <p className="mt-3 text-slate-600">
//             {error || "We couldn't find this course."}
//           </p>

//           <div className="mt-6 flex flex-wrap justify-center gap-3">
//             <button
//               onClick={() => window.location.reload()}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100"
//             >
//               <RefreshCw size={16} />
//               Try again
//             </button>

//             <Link
//               to="/courses"
//               className="rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700"
//             >
//               Browse courses
//             </Link>
//           </div>
//         </div>
//       </main>
//     );
//   }

//   const price = Number(course.price);
//   const formattedPrice = Number.isFinite(price)
//     ? price.toLocaleString("en-IN")
//     : course.price;

//   return (
//     <main className="min-h-screen bg-slate-50">
//       {/* Hero */}
//       <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
//         <div className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
//         <div className="absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

//         <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.45fr_0.75fr] lg:items-center lg:gap-16 lg:py-20">
//           <motion.div
//             initial={{ opacity: 0, y: 22 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55 }}
//           >
//             <Link
//               to="/courses"
//               className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200 transition hover:text-white"
//             >
//               <ArrowLeft size={17} />
//               Back to all courses
//             </Link>

//             <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-3.5 py-2 text-sm text-emerald-100 backdrop-blur">
//               <GraduationCap size={17} />
//               Explore your next skill
//             </div>

//             <h1 className="mt-6 max-w-3xl break-words text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//               {course.title}
//             </h1>

//             <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-100 sm:text-lg">
//               {course.description}
//             </p>

//             <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm text-emerald-100">
//               <span className="flex items-center gap-2">
//                 <BookOpen size={18} />
//                 Digital course
//               </span>
//               <span className="flex items-center gap-2">
//                 <Clock3 size={18} />
//                 Learn at your pace
//               </span>
//               <span className="flex items-center gap-2">
//                 <ShieldCheck size={18} />
//                 Secure checkout
//               </span>
//             </div>
//           </motion.div>

//           {/* Purchase card */}
//           <motion.aside
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, delay: 0.12 }}
//             className="rounded-3xl border border-white/60 bg-white p-5 text-slate-900 shadow-2xl shadow-black/20 sm:p-7"
//           >
//             <div className="flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100">
//               <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white/80 shadow-lg">
//                 <GraduationCap className="h-16 w-16 text-emerald-700" />
//               </div>
//             </div>

//             <p className="mt-6 text-sm font-semibold text-slate-500">
//               Course price
//             </p>

//             <div className="mt-1 flex flex-wrap items-baseline gap-2">
//               <span className="text-4xl font-black tracking-tight text-slate-950">
//                 ₹{formattedPrice}
//               </span>
//               <span className="text-sm text-slate-500">INR</span>
//             </div>

//             <p className="mt-2 text-sm text-slate-500">
//               One-time purchase
//             </p>

//             <button
//               type="button"
//               onClick={() => {
//                 alert(
//                   "The Razorpay purchase flow will be connected in the payment module."
//                 );
//               }}
//               className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 active:translate-y-0"
//             >
//               <ShoppingCart size={19} />
//               Buy this course
//             </button>

//             <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
//               {[
//                 "Secure online payment",
//                 "Course access after verified purchase",
//                 "Digital course content",
//               ].map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-start gap-2.5 text-sm text-slate-600"
//                 >
//                   <CheckCircle2
//                     size={18}
//                     className="mt-0.5 shrink-0 text-emerald-600"
//                   />
//                   <span>{item}</span>
//                 </div>
//               ))}
//             </div>
//           </motion.aside>
//         </div>
//       </section>

//       {/* Course overview */}
//       <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
//         <div className="grid gap-10 lg:grid-cols-[1fr_0.65fr]">
//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
//               Course overview
//             </p>

//             <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
//               Build skills that move you forward.
//             </h2>

//             <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">
//               {course.description}
//             </p>
//           </div>

//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <h3 className="text-lg font-bold text-slate-900">
//               Course information
//             </h3>

//             <div className="mt-5 divide-y divide-slate-100">
//               <div className="flex items-center justify-between gap-4 py-4">
//                 <span className="text-sm text-slate-500">Course ID</span>
//                 <span className="font-semibold text-slate-800">
//                   #{course.id}
//                 </span>
//               </div>

//               <div className="flex items-center justify-between gap-4 py-4">
//                 <span className="text-sm text-slate-500">Format</span>
//                 <span className="font-semibold text-slate-800">
//                   Digital
//                 </span>
//               </div>

//               <div className="flex items-center justify-between gap-4 py-4">
//                 <span className="text-sm text-slate-500">Price</span>
//                 <span className="font-bold text-emerald-700">
//                   ₹{formattedPrice}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  ShieldCheck,
  ShoppingCart,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { fetch_retry_get } from "../apiManager";
import api from "../api";
import { useAuth } from "../context/useAuth";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => resolve(Boolean(window.Razorpay)),
        { once: true },
      );
      existingScript.addEventListener("error", () => resolve(false), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
}

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, token } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadCourse = async () => {
      setLoading(true);
      setError("");
      setCourse(null);

      try {
        const response = await fetch_retry_get(`/api/courses/${id}`);

        if (!cancelled) {
          setCourse(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              "Unable to load this course. Please try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadCourse();
    } else {
      setError("Invalid course ID.");
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handlePurchase = async () => {
    if (!token || !user) {
      navigate("/login", {
        state: { from: location },
      });
      return;
    }

    if (isPurchasing || !course) return;

    setIsPurchasing(true);
    setPaymentError("");
    setPaymentSuccess("");

    let checkoutOpened = false;

    try {
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error(
          "Unable to load Razorpay Checkout. Please check your internet connection.",
        );
      }

      // Create the order on the backend.
      const orderResponse = await api.post(`/api/payments/orders/${course.id}`);

      const order = orderResponse.data;

      if (
        !order?.orderId ||
        !order?.keyId ||
        order?.amount == null ||
        !order?.currency
      ) {
        throw new Error(
          "The server returned incomplete payment order details.",
        );
      }

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "BizUpgrade",
        description: course.title,
        order_id: order.orderId,
        prefill: {
          name: user.name || "",
          email: user.email || "",
        },
        theme: {
          color: "#047857",
        },
        modal: {
          ondismiss: () => {
            setIsPurchasing(false);
          },
        },
        handler: async (paymentResponse) => {
          try {
            setPaymentError("");

            // Verify the payment on the backend.
            await api.post("/api/payments/verify", {
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            });

            setPaymentSuccess(
              "Payment verified successfully! Your course has been purchased.",
            );

            navigate("/my-learning", {
              replace: true,
              state: {
                toast: {
                  type: "success",
                  message:
                    "Payment successful! You can now download your course PDF.",
                },
              },
            });
          } catch (err) {
            setPaymentError(
              err.response?.data?.message ||
                "Payment verification failed. If money was deducted, please contact support before trying to pay again.",
            );
          } finally {
            setIsPurchasing(false);
          }
        },
      });

      checkout.on("payment.failed", (response) => {
        setPaymentError(
          response.error?.description || "Payment failed. Please try again.",
        );
        setIsPurchasing(false);
      });

      checkout.open();
      checkoutOpened = true;
    } catch (err) {
      setPaymentError(
        err.response?.data?.message ||
          err.message ||
          "Unable to start checkout. Please try again.",
      );
    } finally {
      if (!checkoutOpened) {
        setIsPurchasing(false);
      }
    }
  };

  if (loading) {
    return (
      <main className="w-full bg-slate-50 px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-7xl animate-pulse space-y-8">
          <div className="h-5 w-36 rounded bg-slate-200" />
          <div className="space-y-4">
            <div className="h-12 max-w-2xl rounded-lg bg-slate-200" />
            <div className="h-5 max-w-xl rounded bg-slate-200" />
            <div className="h-5 max-w-md rounded bg-slate-200" />
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="h-80 rounded-3xl bg-slate-200" />
            <div className="h-[420px] rounded-3xl bg-slate-200" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className="flex min-h-[65vh] w-full items-center justify-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50">
            <AlertCircle className="h-8 w-8 text-rose-500" />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-slate-900">
            Course unavailable
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            {error ||
              "We couldn't find this course. It may have been removed or is temporarily unavailable."}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <RefreshCw size={16} />
              Try again
            </button>

            <Link
              to="/courses"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Browse courses
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const price = Number(course.price);

  const formattedPrice = Number.isFinite(price)
    ? price.toLocaleString("en-IN")
    : course.price;

  const courseBenefits = [
    "Digital PDF learning material",
    "Learn at your own pace",
    "One-time payment",
    "Access after payment verification",
  ];

  const learningSteps = [
    {
      number: "01",
      title: "Choose your course",
      description:
        "Explore the course details and decide if it matches your learning goals.",
    },
    {
      number: "02",
      title: "Complete secure payment",
      description: "Pay securely using the available online payment options.",
    },
    {
      number: "03",
      title: "Access your learning material",
      description:
        "After successful payment verification, find your purchased course in My Learning.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
            {/* Course Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-w-0"
            >
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200 transition hover:text-white"
              >
                <ArrowLeft size={17} />
                Back to all courses
              </Link>

              <h1 className="mt-5 max-w-3xl break-words text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                {course.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-100 sm:text-lg sm:leading-8">
                {course.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4 text-sm text-emerald-100">
                <span className="flex items-center gap-2">
                  <BookOpen size={18} />
                  Digital learning
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={18} />
                  Self-paced learning
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={18} />
                  Secure checkout
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  One-time purchase
                </span>

                <span className="text-sm text-emerald-200">
                  No recurring subscription
                </span>
              </div>
            </motion.div>

            {/* Purchase Card */}
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full min-w-0 rounded-3xl border border-white/60 bg-white p-5 text-slate-900 shadow-2xl shadow-black/20 sm:p-7"
            >
              <div className="flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 sm:h-48">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/80 bg-white/80 shadow-lg sm:h-28 sm:w-28">
                  <GraduationCap className="h-14 w-14 text-emerald-700" />
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Course price
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl font-black tracking-tight text-slate-950">
                    ₹{formattedPrice}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    INR
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  One-time payment. No recurring charges.
                </p>
              </div>

              {paymentError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
                >
                  {paymentError}
                </div>
              )}

              {paymentSuccess && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
                >
                  {paymentSuccess}
                </div>
              )}

              <button
                type="button"
                onClick={handlePurchase}
                disabled={isPurchasing}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ShoppingCart size={19} />
                {isPurchasing ? "Processing..." : "Buy this course"}
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                <ShieldCheck size={15} className="text-emerald-600" />
                Secure payment through Razorpay
              </div>

              <div className="mt-5 border-t border-slate-100 pt-5">
                <p className="mb-3 text-sm font-bold text-slate-900">
                  What's included
                </p>

                <div className="space-y-3">
                  {courseBenefits.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />
                      <span className="text-sm leading-6 text-slate-600">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              title: "Learn anytime",
              description: "Study at a pace that works for you.",
              icon: Clock3,
            },
            {
              title: "Digital material",
              description: "Convenient PDF-based learning resources.",
              icon: BookOpen,
            },
            {
              title: "Secure checkout",
              description: "Payments handled through Razorpay.",
              icon: ShieldCheck,
            },
            {
              title: "Easy access",
              description: "Find purchased courses in My Learning.",
              icon: GraduationCap,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              About this course
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Build skills that move you forward.
            </h2>

            <p className="mt-6 whitespace-pre-line text-base leading-8 text-slate-600">
              {course.description ||
                "Explore this course and discover learning material designed to support your growth."}
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-slate-950">
                Why choose this course?
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Flexible learning",
                    description: "Learn whenever it suits your schedule.",
                  },
                  {
                    title: "Focused content",
                    description:
                      "Keep your learning material organized in one place.",
                  },
                  {
                    title: "Digital convenience",
                    description:
                      "Access your purchased course through your account.",
                  },
                  {
                    title: "One-time payment",
                    description:
                      "No recurring subscription charges for this purchase.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-200 hover:shadow-md"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-emerald-600"
                      />
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Course Information */}
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              At a glance
            </p>

            <h3 className="mt-3 text-2xl font-extrabold text-slate-950">
              Course information
            </h3>

            <div className="mt-7 divide-y divide-slate-100">
              <div className="flex items-center justify-between gap-4 py-5">
                <span className="text-sm text-slate-500">Course ID</span>
                <span className="break-all text-right font-semibold text-slate-800">
                  #{course.id}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <span className="text-sm text-slate-500">Format</span>
                <span className="font-semibold text-slate-800">
                  Digital PDF
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <span className="text-sm text-slate-500">Payment</span>
                <span className="font-semibold text-slate-800">One-time</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <span className="text-sm text-slate-500">Access</span>
                <span className="text-right font-semibold text-emerald-700">
                  After verification
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <span className="text-sm text-slate-500">Price</span>
                <span className="text-lg font-black text-slate-950">
                  ₹{formattedPrice}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePurchase}
              disabled={isPurchasing}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ShoppingCart size={18} />
              {isPurchasing ? "Processing..." : "Get this course"}
            </button>
          </aside>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              Simple and convenient
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Start learning in three steps.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Getting started is simple. Choose your course, complete your
              purchase, and access your learning material.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {learningSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
              >
                <span className="text-3xl font-black text-emerald-600">
                  {step.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-emerald-950 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <GraduationCap className="mx-auto h-12 w-12 text-emerald-300" />

          <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-100">
            Invest in your learning and start building skills that can help you
            move forward.
          </p>

          <button
            type="button"
            onClick={handlePurchase}
            disabled={isPurchasing}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-emerald-900 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <ShoppingCart size={19} />
            {isPurchasing ? "Processing..." : `Buy for ₹${formattedPrice}`}
          </button>
        </div>
      </section>
    </main>
  );
}
