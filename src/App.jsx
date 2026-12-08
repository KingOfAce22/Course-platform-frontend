
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import PurchaseHistory from "./pages/PurchaseHistory";

import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminCourses from "./pages/Admin/AdminCourses";
import AdminTransactions from "./pages/Admin/AdminTransactions";
import Home from "./pages/home";
import MyLearning from "./pages/MyLearning";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import PublicLayout from "./layouts/PublicLayout";

function NotFound() {
  return (
    <main className="px-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="mt-3 text-slate-600">
        This page could not be found.
      </p>
      <a
        href="/"
        className="mt-6 inline-block rounded-xl bg-emerald-950 px-5 py-3 text-white"
      >
        Back to home
      </a>
    </main>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <ScrollToTop />
      <Navbar />

      <Routes>
        {/* Public pages */}
        <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/aboutus" element={<AboutUs/>} />
         <Route path="/contactus" element={<Contact/>} />
</Route>

        {/* Protected user workspace */}
        <Route element={<ProtectedRoute />}>
          <Route element={<UserLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-learning" element={<MyLearning />} />
            <Route
              path="/purchase-history"
              element={<PurchaseHistory />}
            />

            {/* Add your existing My Learning component here
                once its filename and route are confirmed. */}
          </Route>
        </Route>

        {/* Protected admin workspace */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="courses" element={<AdminCourses />} />
            <Route
              path="transactions"
              element={<AdminTransactions />}
            />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
