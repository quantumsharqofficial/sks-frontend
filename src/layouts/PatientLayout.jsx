import React from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FiHome, FiCalendar, FiActivity, FiLogOut } from "react-icons/fi";
import logo from "../assets/logo/logo-transparent.png";

const PatientLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/patient/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/patient/dashboard", icon: <FiHome size={24} /> },
    { name: "Appointments", path: "/patient/appointments", icon: <FiCalendar size={24} /> },
    { name: "Pain Tracker", path: "/patient/pain-trackers", icon: <FiActivity size={24} /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-16">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src={logo} alt="SKS Hospital Logo" className="h-10 w-auto object-contain" />
        </div>
        <div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <FiLogOut size={18} />
            <span className="text-sm font-medium hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-hidden">
        <Outlet />
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center py-3 z-50 pb-safe">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? "text-pink-500" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default PatientLayout;
