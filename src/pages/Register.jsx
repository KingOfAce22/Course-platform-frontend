
// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/useAuth";

// export default function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setError("");

//     if (
//       !form.name.trim() ||
//       !form.email.trim() ||
//       !form.phone.trim() ||
//       !form.password
//     ) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     if (!/^\S+@\S+\.\S+$/.test(form.email)) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     if (!/^\d{10}$/.test(form.phone)) {
//       setError("Enter a valid 10-digit phone number.");
//       return;
//     }

//     if (form.password.length < 8) {
//       setError("Password must contain at least 8 characters.");
//       return;
//     }

//     if (form.password !== form.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     setLoading(true);

//     try {
//       await register({
//         name: form.name.trim(),
//         email: form.email.trim(),
//         phone: form.phone.trim(),
//         password: form.password,
//       });

//       navigate(location.state?.from?.pathname || "/courses", {
//         replace: true,
//       });
//     } catch (err) {
//       const status = err.response?.status;
//       const responseData = err.response?.data;

//       if (status === 409) {
//         setError("An account with this email may already exist.");
//       } else if (!err.response) {
//         setError("Unable to connect to the server. Please try again.");
//       } else {
//         setError(
//           responseData?.message ||
//             responseData?.error ||
//             "Registration failed. Please check your details."
//         );
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 px-4 py-12 text-white">
//       <div className="mx-auto grid min-h-[80vh] max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl md:grid-cols-2">
//         <div className="hidden flex-col justify-between bg-gradient-to-br from-indigo-600 via-violet-600 to-slate-900 p-12 md:flex">
//           <div>
//             <Link to="/" className="text-xl font-bold tracking-tight">
//               CoursePlatform
//             </Link>
//           </div>

//           <div>
//             <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-200">
//               Start learning today
//             </p>
//             <h1 className="text-4xl font-bold leading-tight">
//               Build skills.
//               <br />
//               Unlock your potential.
//             </h1>
//             <p className="mt-5 max-w-sm text-indigo-100">
//               Create your account and continue your learning journey with
//               courses designed to help you grow.
//             </p>
//           </div>

//           <p className="text-sm text-indigo-200">
//             Your next chapter starts here.
//           </p>
//         </div>

//         <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
//           <div className="w-full max-w-md">
//             <Link
//               to="/"
//               className="text-sm text-slate-400 transition hover:text-white"
//             >
//               ← Back to home
//             </Link>

//             <h2 className="mt-8 text-3xl font-bold tracking-tight">
//               Create your account
//             </h2>
//             <p className="mt-2 text-sm text-slate-400">
//               Enter your details to get started.
//             </p>

//             {error && (
//               <div
//                 role="alert"
//                 className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
//               >
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="mt-7 space-y-5">
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="mb-2 block text-sm font-medium text-slate-200"
//                 >
//                   Full name
//                 </label>
//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   autoComplete="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   placeholder="Enter your full name"
//                   required
//                   className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="email"
//                   className="mb-2 block text-sm font-medium text-slate-200"
//                 >
//                   Email address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   value={form.email}
//                   onChange={handleChange}
//                   placeholder="you@example.com"
//                   required
//                   className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="phone"
//                   className="mb-2 block text-sm font-medium text-slate-200"
//                 >
//                   Phone number
//                 </label>
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   inputMode="numeric"
//                   autoComplete="tel"
//                   value={form.phone}
//                   onChange={handleChange}
//                   placeholder="10-digit mobile number"
//                   maxLength={10}
//                   required
//                   className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="password"
//                   className="mb-2 block text-sm font-medium text-slate-200"
//                 >
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="new-password"
//                   value={form.password}
//                   onChange={handleChange}
//                   placeholder="At least 8 characters"
//                   minLength={8}
//                   required
//                   className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="confirmPassword"
//                   className="mb-2 block text-sm font-medium text-slate-200"
//                 >
//                   Confirm password
//                 </label>
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type="password"
//                   autoComplete="new-password"
//                   value={form.confirmPassword}
//                   onChange={handleChange}
//                   placeholder="Re-enter your password"
//                   required
//                   className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {loading ? "Creating account..." : "Create account"}
//               </button>
//             </form>

//             <p className="mt-6 text-center text-sm text-slate-400">
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="font-semibold text-indigo-400 hover:text-indigo-300"
//               >
//                 Sign in
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useAuth } from "../context/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();

    if (!name || !email || !phone || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        name,
        email,
        phone,
        password: form.password,
      });

      navigate("/login", {
  replace: true,
  state: { registered: true },
});
    } catch (err) {
      const status = err.response?.status;
      const responseData = err.response?.data;

      if (status === 409) {
        setError("An account with these details may already exist.");
      } else if (!err.response) {
        setError("Unable to connect to the server. Please try again.");
      } else {
        setError(
          responseData?.message ||
            responseData?.error ||
            "Registration failed. Please check your details.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-2">
        {/* Left branding panel — matches Login */}
        <section className="relative hidden overflow-hidden bg-emerald-950 p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />

          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-emerald-950">
                <GraduationCap size={27} />
              </span>
              <span className="text-xl font-black tracking-tight">
                BIZUPGRADE
              </span>
            </Link>

            <p className="mt-20 text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">
              Your next chapter starts here
            </p>

            <h1 className="mt-5 max-w-md text-5xl font-black leading-tight tracking-tight xl:text-6xl">
              Start learning.
              <br />
              Start growing.
            </h1>

            <p className="mt-6 max-w-md leading-8 text-emerald-100">
              Create your account, explore your interests, and build practical
              skills for your future.
            </p>
          </div>

          <div className="relative flex items-center gap-3 text-sm text-emerald-100">
            <ShieldCheck size={20} />
            Your learning journey starts here
          </div>
        </section>

        {/* Registration form */}
        <section className="p-6 sm:p-10 lg:p-10 xl:p-12">
          <div className="mx-auto max-w-md">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700 lg:hidden"
            >
              <GraduationCap size={20} />
              BizUpgrade
            </Link>

            <div className="mt-7 lg:mt-2">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Join BizUpgrade
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Fill in your details to get started with your learning journey.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {/* Full name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Phone number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((value) => !value)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
                {!loading && <ArrowRight size={18} />}
              </motion.button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-emerald-700 transition hover:text-emerald-800"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
