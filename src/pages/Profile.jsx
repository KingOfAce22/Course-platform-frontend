/* eslint-disable react-hooks/set-state-in-effect */

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BookOpen,
//   Check,
//   GraduationCap,
//   Mail,
//   Pencil,
//   Phone,
//   ShieldCheck,
//   UserRound,
//   LogOut,
//   X,
// } from "lucide-react";
// import { useAuth } from "../context/useAuth";

// export default function Profile() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [editing, setEditing] = useState(false);
//   const [name, setName] = useState(user?.name || "");
//   const [phone, setPhone] = useState(user?.phone || "");
//   const [message, setMessage] = useState("");

//   const displayName = user?.name || "Student";
//   const email = user?.email || "Email unavailable";

//   const handleLogout = () => {
//     logout();
//     navigate("/", { replace: true });
//   };

//   const handleSave = (event) => {
//     event.preventDefault();
//     setMessage(
//       "Your changes are only temporary. Profile updates need a backend API to be saved permanently."
//     );
//     setEditing(false);
//   };

//   const initials = displayName
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((part) => part[0].toUpperCase())
//     .join("");

//   const cardClass =
//     "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6";

//   return (
//     <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-8 sm:px-6 lg:py-12">
//       <div className="mx-auto max-w-6xl">
//         {/* Page header */}
//         <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <Link
//               to="/courses"
//               className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
//             >
//               <ArrowLeft size={17} />
//               Back to courses
//             </Link>

//             <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
//               My Account
//             </h1>
//             <p className="mt-2 text-sm text-slate-500">
//               Manage your profile and account settings.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleLogout}
//             className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
//           >
//             <LogOut size={17} />
//             Sign out
//           </button>
//         </div>

//         {/* Profile banner */}
//         <motion.section
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.3 }}
//           className="relative mb-6 overflow-hidden rounded-3xl bg-emerald-950 p-6 text-white sm:p-9"
//         >
//           <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl" />

//           <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
//             <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400 text-3xl font-black text-emerald-950 shadow-lg shadow-black/10">
//               {initials || <UserRound size={34} />}
//             </div>

//             <div className="min-w-0 flex-1">
//               <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">
//                 Student account
//               </p>
//               <h2 className="mt-2 break-words text-2xl font-black sm:text-3xl">
//                 {displayName}
//               </h2>
//               <p className="mt-2 break-all text-sm text-emerald-100">
//                 {email}
//               </p>
//             </div>

//             <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
//               <ShieldCheck size={17} />
//               Account overview
//             </div>
//           </div>
//         </motion.section>

//         <div className="grid gap-6 lg:grid-cols-3">
//           {/* Personal information */}
//           <section className={`${cardClass} lg:col-span-2`}>
//             <div className="flex items-start justify-between gap-4">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                     <UserRound size={20} />
//                   </span>
//                   <h2 className="text-lg font-bold text-slate-950">
//                     Personal information
//                   </h2>
//                 </div>
//                 <p className="mt-3 text-sm text-slate-500">
//                   Your basic account details.
//                 </p>
//               </div>

//               {!editing && (
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setName(user?.name || "");
//                     setPhone(user?.phone || "");
//                     setMessage("");
//                     setEditing(true);
//                   }}
//                   className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
//                 >
//                   <Pencil size={15} />
//                   Edit
//                 </button>
//               )}
//             </div>

//             {message && (
//               <div
//                 role="status"
//                 className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
//               >
//                 {message}
//               </div>
//             )}

//             {editing ? (
//               <form onSubmit={handleSave} className="mt-6 space-y-5">
//                 <div>
//                   <label
//                     htmlFor="profile-name"
//                     className="mb-2 block text-sm font-semibold text-slate-700"
//                   >
//                     Full name
//                   </label>
//                   <input
//                     id="profile-name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     required
//                     className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="profile-phone"
//                     className="mb-2 block text-sm font-semibold text-slate-700"
//                   >
//                     Phone number
//                   </label>
//                   <input
//                     id="profile-phone"
//                     type="tel"
//                     inputMode="numeric"
//                     maxLength={10}
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
//                   />
//                 </div>

//                 <p className="text-xs leading-5 text-slate-500">
//                   Email address cannot be changed here. Saving permanently
//                   requires a backend profile-update endpoint.
//                 </p>

//                 <div className="flex flex-wrap gap-3">
//                   <button
//                     type="submit"
//                     className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700"
//                   >
//                     <Check size={17} />
//                     Save form
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setEditing(false);
//                       setMessage("");
//                     }}
//                     className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
//                   >
//                     <X size={17} />
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             ) : (
//               <div className="mt-6 divide-y divide-slate-100">
//                 <div className="flex items-start gap-4 py-4 first:pt-0">
//                   <Mail
//                     size={19}
//                     className="mt-1 shrink-0 text-slate-400"
//                   />
//                   <div className="min-w-0">
//                     <p className="text-sm text-slate-500">Email address</p>
//                     <p className="mt-1 break-all font-semibold text-slate-900">
//                       {email}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4 py-4">
//                   <UserRound
//                     size={19}
//                     className="mt-1 shrink-0 text-slate-400"
//                   />
//                   <div className="min-w-0">
//                     <p className="text-sm text-slate-500">Full name</p>
//                     <p className="mt-1 font-semibold text-slate-900">
//                       {displayName}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4 py-4 last:pb-0">
//                   <Phone
//                     size={19}
//                     className="mt-1 shrink-0 text-slate-400"
//                   />
//                   <div className="min-w-0">
//                     <p className="text-sm text-slate-500">Phone number</p>
//                     <p className="mt-1 font-semibold text-slate-900">
//                       {user?.phone || "Not provided"}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>

//           {/* Quick links */}
//           <aside className="space-y-6">
//             <section className={cardClass}>
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                 <BookOpen size={22} />
//               </div>

//               <h2 className="mt-4 text-lg font-bold text-slate-950">
//                 Continue learning
//               </h2>
//               <p className="mt-2 text-sm leading-6 text-slate-500">
//                 Browse available courses and find your next learning goal.
//               </p>

//               <Link
//                 to="/courses"
//                 className="mt-5 inline-flex items-center gap-2 font-bold text-emerald-700 transition hover:text-emerald-800"
//               >
//                 Explore courses
//                 <ArrowRight size={17} />
//               </Link>
//             </section>

//             <section className={cardClass}>
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
//                 <ShieldCheck size={22} />
//               </div>

//               <h2 className="mt-4 text-lg font-bold text-slate-950">
//                 Account security
//               </h2>
//               <p className="mt-2 text-sm leading-6 text-slate-500">
//                 Keep your login credentials secure. Password recovery can be
//                 added once your backend API is ready.
//               </p>

//               <Link
//                 to="/login"
//                 className="mt-5 inline-flex items-center gap-2 font-bold text-emerald-700 transition hover:text-emerald-800"
//               >
//                 Login page
//                 <ArrowRight size={17} />
//               </Link>
//             </section>
//           </aside>
//         </div>

//         <footer className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-slate-400">
//           <GraduationCap size={17} />
//           <span>BizUpgrade</span>
//           <span>·</span>
//           <span>Your learning journey starts here.</span>
//         </footer>
//       </div>
//     </main>
//   );
// }



import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,

  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

import { useAuth } from "../context/useAuth";

export default function Profile() {
  const { user} = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user?.name, user?.phone]);

  const displayName = user?.name || "Business learner";
  const email = user?.email || "Email unavailable";

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");


  const handleSave = (event) => {
    event.preventDefault();

    // No profile-update endpoint is currently connected.
    // Avoid pretending that these edits were saved permanently.
    setMessage(
      "Your changes haven't been saved. Connect a backend profile-update API to save them permanently."
    );
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setEditing(false);
    setMessage("");
  };

  const cardClass =
    "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30 sm:p-6";

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Page header */}
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
              BIZUPGRADE / ACCOUNT
            </p>
          </div>
        </motion.header>

        {/* Profile banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative isolate mb-7 overflow-hidden rounded-[28px] bg-[#102650] p-6 text-white sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/30 bg-emerald-400 text-3xl font-black text-[#102650] shadow-lg">
              {initials || <UserRound size={34} />}
            </div>

            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                <Sparkles size={14} />
                BIZUPGRADE member
              </div>
              <h2 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
                {displayName}
              </h2>
              <p className="mt-2 break-all text-sm text-slate-300">
                {email}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              <ShieldCheck size={17} />
              Account overview
            </div>
          </div>
        </motion.section>

      
<div className="w-full min-w-0">
  {/* Personal information */}
  <motion.section
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`${cardClass} w-full min-w-0 p-4 sm:p-6`}
  >
    {/* Header */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 sm:h-11 sm:w-11">
          <UserRound size={21} />
        </span>

        <div className="min-w-0">
          <h2 className="text-base font-bold text-[#102650] sm:text-lg">
            Personal information
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Your account details
          </p>
        </div>
      </div>

      {!editing && (
        <button
          type="button"
          onClick={() => {
            setName(user?.name || "");
            setPhone(user?.phone || "");
            setMessage("");
            setEditing(true);
          }}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 sm:w-auto"
        >
          <Pencil size={15} />
          Edit
        </button>
      )}
    </div>

    {/* Message */}
    {message && (
      <div
        role="status"
        className="mt-5 break-words rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
      >
        {message}
      </div>
    )}

    {editing ? (
      <form onSubmit={handleSave} className="mt-6 space-y-5">

        {/* Full name */}
        <div className="min-w-0">
          <label
            htmlFor="profile-name"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Full name
          </label>

          <input
            id="profile-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
            maxLength={100}
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 sm:text-base"
          />
        </div>

        {/* Email */}
        <div className="min-w-0">
          <label
            htmlFor="profile-email"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Email address
          </label>

          <input
            id="profile-email"
            type="email"
            value={email}
            readOnly
            className="w-full min-w-0 cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 sm:text-base"
          />
        </div>

        {/* Phone */}
        <div className="min-w-0">
          <label
            htmlFor="profile-phone"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Phone number
          </label>

          <input
            id="profile-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            value={phone}
            onChange={(event) =>
              setPhone(event.target.value.replace(/\D/g, ""))
            }
            placeholder="Enter your phone number"
            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 sm:text-base"
          />
        </div>

        <p className="text-xs leading-5 text-slate-500">
          Profile updates require a backend API. These fields will not
          be saved permanently until that API is connected.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#102650] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#193866] sm:w-auto"
          >
            <Check size={17} />
            Save changes
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
          >
            <X size={17} />
            Cancel
          </button>
        </div>
      </form>
    ) : (
      <div className="mt-6 divide-y divide-slate-100">

        {/* Email */}
        <div className="flex min-w-0 items-start gap-3 py-4 first:pt-0 sm:gap-4">
          <Mail size={19} className="mt-1 shrink-0 text-slate-400" />

          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 sm:text-sm">
              Email address
            </p>
            <p className="mt-1 break-all text-sm font-semibold text-[#102650] sm:text-base">
              {email}
            </p>
          </div>
        </div>

        {/* Name */}
        <div className="flex min-w-0 items-start gap-3 py-4 sm:gap-4">
          <UserRound
            size={19}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 sm:text-sm">
              Full name
            </p>
            <p className="mt-1 break-words text-sm font-semibold text-[#102650] sm:text-base">
              {displayName}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex min-w-0 items-start gap-3 py-4 last:pb-0 sm:gap-4">
          <Phone
            size={19}
            className="mt-1 shrink-0 text-slate-400"
          />

          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 sm:text-sm">
              Phone number
            </p>
            <p className="mt-1 text-sm font-semibold text-[#102650] sm:text-base">
              {user?.phone || "Not provided"}
            </p>
          </div>
        </div>

      </div>
    )}
  </motion.section>
</div>


        {/* Footer note */}
        <footer className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-slate-400">
          <ShieldCheck size={15} />
          <span>BIZUPGRADE</span>
          <span>·</span>
          <span>Your business learning workspace</span>
        </footer>
      </div>
    </main>
  );
}

