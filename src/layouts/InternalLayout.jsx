import Header from "@/components/Header.jsx";
import BottomNav from "@/components/BottomNav.jsx";
import { Outlet } from "react-router-dom";

const InternalLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#FEFEFE] via-[#FEFEFE] to-[#FFB4A2]/5">
      <Header />
      <main className="flex-1 p-4">
        <Outlet /> {/* protected page content */}
      </main>
      <BottomNav />
    </div>
  );
}

export default InternalLayout;
