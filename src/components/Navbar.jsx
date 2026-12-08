// import { useDispatch, useSelector } from "react-redux";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Menu,
//   X,
//   GraduationCap,
//   ArrowUpRight,
//   UserRound,
//   LogOut,
//   LayoutDashboard,
// } from "lucide-react";

// import { toggleMobileMenu, closeMobileMenu } from "../store/slices/uiSlice";

// import { useAuth } from "../context/useAuth";

// const linkClass = ({ isActive }) =>
//   `text-sm font-medium transition-colors ${
//     isActive ? "text-emerald-700" : "text-slate-600 hover:text-emerald-700"
//   }`;

// export default function Navbar() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const open = useSelector((state) => state.ui.mobileMenuOpen);

//   const { user, token, loading, logout } = useAuth();
//   const isLoggedIn = Boolean(token && user);

//   const close = () => dispatch(closeMobileMenu());

//   const handleLogout = () => {
//     logout();
//     close();
//     navigate("/", { replace: true });
//   };

//   return (
//     <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
//       <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         {/* Brand */}
//         <Link to="/" onClick={close} className="flex items-center gap-2.5">
//           <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-950 text-white">
//             <GraduationCap size={23} />
//           </span>

//           <span className="text-xl font-extrabold tracking-tight text-brand-950">
//             course<span className="text-emerald-600">craft</span>
//           </span>
//         </Link>

//         {/* Desktop navigation */}

//         {/* Desktop navigation */}
//         <div className="hidden items-center gap-8 md:flex">
//           <NavLink to="/" className={linkClass}>
//             Home
//           </NavLink>

//           <NavLink to="/courses" className={linkClass}>
//             Explore courses
//           </NavLink>

//           {!loading && isLoggedIn && (
//             <NavLink to="/dashboard" className={linkClass}>
//               Dashboard
//             </NavLink>
//           )}
//         </div>

//         {/* Desktop authentication actions */}
//         <div className="hidden items-center gap-3 md:flex">
//           {loading ? (
//             <div
//               className="h-10 w-28 animate-pulse rounded-xl bg-slate-100"
//               aria-label="Loading account"
//             />
//           ) : isLoggedIn ? (
//             <>
//               <Link
//                 to="/profile"
//                 className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
//               >
//                 <UserRound size={17} />
//                 My Account
//               </Link>

//               <button
//                 type="button"
//                 onClick={handleLogout}
//                 className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
//               >
//                 <LogOut size={17} />
//                 Log out
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
//               >
//                 Log in
//               </Link>

//               <Link
//                 to="/register"
//                 className="inline-flex items-center gap-2 rounded-xl bg-brand-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//               >
//                 Get started
//                 <ArrowUpRight size={16} />
//               </Link>
//             </>
//           )}
//         </div>

//         {/* Mobile menu button */}
//         <button
//           type="button"
//           aria-label={open ? "Close menu" : "Open menu"}
//           aria-expanded={open}
//           onClick={() => dispatch(toggleMobileMenu())}
//           className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-50 md:hidden"
//         >
//           {open ? <X size={21} /> : <Menu size={21} />}
//         </button>
//       </nav>

//       {/* Mobile navigation */}
//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.22, ease: "easeInOut" }}
//             className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
//           >
//             <div className="flex flex-col gap-1 px-4 py-4">
//               <NavLink
//                 to="/"
//                 onClick={close}
//                 className={({ isActive }) =>
//                   `rounded-xl px-4 py-3 text-sm font-medium transition ${
//                     isActive
//                       ? "bg-emerald-50 text-emerald-800"
//                       : "text-slate-700 hover:bg-slate-50"
//                   }`
//                 }
//               >
//                 Home
//               </NavLink>

//               <NavLink
//                 to="/courses"
//                 onClick={close}
//                 className={({ isActive }) =>
//                   `rounded-xl px-4 py-3 text-sm font-medium transition ${
//                     isActive
//                       ? "bg-emerald-50 text-emerald-800"
//                       : "text-slate-700 hover:bg-slate-50"
//                   }`
//                 }
//               >
//                 Explore courses
//               </NavLink>

//               {!loading && isLoggedIn && (
//                 <NavLink
//                   to="/dashboard"
//                   onClick={close}
//                   className={({ isActive }) =>
//                     `flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
//                       isActive
//                         ? "bg-emerald-50 text-emerald-800"
//                         : "text-slate-700 hover:bg-slate-50"
//                     }`
//                   }
//                 >
//                   <LayoutDashboard size={17} />
//                   Dashboard
//                 </NavLink>
//               )}

//               {loading ? (
//                 <div
//                   className="my-2 h-10 animate-pulse rounded-xl bg-slate-100"
//                   aria-label="Loading account"
//                 />
//               ) : isLoggedIn ? (
//                 <>
//                   <NavLink
//                     to="/profile"
//                     onClick={close}
//                     className={({ isActive }) =>
//                       `flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
//                         isActive
//                           ? "bg-emerald-50 text-emerald-800"
//                           : "text-slate-700 hover:bg-slate-50"
//                       }`
//                     }
//                   >
//                     <UserRound size={17} />
//                     My Account
//                   </NavLink>

//                   <button
//                     type="button"
//                     onClick={handleLogout}
//                     className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-rose-50 hover:text-rose-700"
//                   >
//                     <LogOut size={17} />
//                     Log out
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <Link
//                     to="/login"
//                     onClick={close}
//                     className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
//                   >
//                     Log in
//                   </Link>

//                   <Link
//                     to="/register"
//                     onClick={close}
//                     className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
//                   >
//                     Get started
//                     <ArrowUpRight size={16} />
//                   </Link>
//                 </>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }



import { useDispatch, useSelector } from "react-redux";
import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  GraduationCap,
  ArrowUpRight,
  LogOut,
} from "lucide-react";

import {
  toggleMobileMenu,
  closeMobileMenu,
} from "../store/slices/uiSlice";

import { useAuth } from "../context/useAuth";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive
      ? "text-emerald-700"
      : "text-slate-600 hover:text-emerald-700"
  }`;

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const open = useSelector((state) => state.ui.mobileMenuOpen);
  const { user, token, loading, logout } = useAuth();

  const isLoggedIn = Boolean(token && user);

  // Workspace pages already have their own sidebar and header.
  const workspacePaths = [
    "/dashboard",
    "/my-learning",
    "/purchase-history",
    "/profile",
  ];

  const isWorkspaceRoute =
    workspacePaths.includes(location.pathname) ||
    location.pathname.startsWith("/admin/") ||
    location.pathname === "/admin";

  const close = () => dispatch(closeMobileMenu());

  const handleLogout = async () => {
    try {
      await logout();
      close();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Hide the public Navbar inside user and admin layouts.
  if (isWorkspaceRoute) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102650] text-white">
            <GraduationCap size={23} />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-[#102650]">
            BIZ<span className="text-emerald-600">UPGRADE</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/courses" className={linkClass}>
            Explore Resources
          </NavLink>
        </div>

        {/* Desktop authentication actions */}
        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <div
              className="h-10 w-28 animate-pulse rounded-xl bg-slate-100"
              aria-label="Loading account"
            />
          ) : isLoggedIn ? (
            <>
              <Link
                to="/dashboard"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                My Workspace
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut size={17} />
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#102650] px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Get started
                <ArrowUpRight size={16} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => dispatch(toggleMobileMenu())}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-50 md:hidden"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <NavLink
                to="/"
                end
                onClick={close}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/courses"
                onClick={close}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                Explore Resources
              </NavLink>

              {loading ? (
                <div
                  className="my-2 h-10 animate-pulse rounded-xl bg-slate-100"
                  aria-label="Loading account"
                />
              ) : isLoggedIn ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={close}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    My Workspace
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-rose-50 hover:text-rose-700"
                  >
                    <LogOut size={17} />
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={close}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Log in
                  </Link>

                  <Link
                    to="/register"
                    onClick={close}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#102650] px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                  >
                    Get started
                    <ArrowUpRight size={16} />
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

