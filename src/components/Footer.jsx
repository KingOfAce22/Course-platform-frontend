
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-indigo-900 bg-indigo-950 px-4 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* Brand and description */}
          <div>
            <Link
              to="/"
              className="text-sm font-bold tracking-tight text-white transition hover:text-emerald-400"
            >
              BizUpgrade
            </Link>

            <p className="mt-1 text-xs leading-relaxed text-indigo-200">
              Empowering your growth through knowledge and practical learning.
            </p>
          </div>

          {/* Footer links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-indigo-200">
            <Link
              to="/courses"
              className="transition hover:text-emerald-400"
            >
              Explore Courses
            </Link>

            <Link
              to="/profile"
              className="transition hover:text-emerald-400"
            >
              My Account
            </Link>

            <Link
              to="/aboutus"
              className="transition hover:text-emerald-400"
            >
              About Us
            </Link>

            <Link
              to="/contactus"
              className="transition hover:text-emerald-400"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 flex flex-col gap-2 border-t border-indigo-800 pt-3 text-xs text-indigo-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} BizUpgrade. All rights reserved.
          </p>

          <p className="text-indigo-200">
            Learn today, lead tomorrow.
          </p>
        </div>

      </div>
    </footer>
  );
}
