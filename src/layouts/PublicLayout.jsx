
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";


export default function PublicLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">

      {/* Page Content */}
      <main className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      {/* Public Footer */}
      <Footer />

    </div>
  );
}
