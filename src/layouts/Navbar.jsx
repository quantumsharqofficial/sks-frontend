import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Axios from "../utils/Axios";

const Navbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);
  const [employeeProfile, setEmployeeProfile] = useState(null);
  const dropdownRef = useRef(null);

  function handleLogout() {
    sessionStorage.clear();
    toast.success("Logged out successfully");
    navigate("/");
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const loadEmployee = async () => {
      if (!user?.email) return;
      try {
        const response = await Axios.get("/employee/by-email", {
          params: { email: user.email },
        });
        setEmployeeProfile(response.data?.data || response.data?.response);
      } catch (err) {
        console.warn("Unable to fetch employee profile", err);
      }
    };
    loadEmployee();
  }, [user]);

  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 text-gray-800 flex items-center justify-between sticky top-0 px-4 md:px-8 shadow-sm z-50">
      {/* Left: Toggle + Brand */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <Icon icon="mdi:menu" width="26" height="26" />
        </button>
        <h1 className="text-lg md:text-xl font-semibold tracking-wide text-gray-800">
          Quantum Physio
        </h1>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-4">
        <div>
          <h4 className="font-semibold">
            Welcome, <span className="font-normal">{employeeProfile?.name || user?.name}</span>
          </h4>
          <p className="text-xs uppercase text-gray-500">
            {employeeProfile?.work_role || user?.role || "Staff"}
          </p>
        </div>
        <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white shadow hover:shadow-md transition overflow-hidden"
              >
                {employeeProfile?.photo ? (
                  <img
                    src={employeeProfile.photo}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Icon icon="mdi:account-circle-outline" width="26" />
                )}
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-30">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm font-medium"
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600 font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
