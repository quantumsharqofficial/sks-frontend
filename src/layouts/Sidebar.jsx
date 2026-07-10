import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaUsers, FaCommentDots } from "react-icons/fa";
import { MdEditCalendar, MdOutlineToday, MdRateReview } from "react-icons/md";
import { GiCash } from "react-icons/gi";
import { RiDeleteBin6Line } from "react-icons/ri";
import {
  FaUsersViewfinder,
  FaUserDoctor,
  FaCalendarCheck,
} from "react-icons/fa6";
import {
  IoChatbubbleEllipsesOutline,
  IoChatbubblesOutline,
} from "react-icons/io5";
import { FaRedo } from "react-icons/fa";
import { TbFileInvoice } from "react-icons/tb";
import axios from "../utils/Axios";
import { FaSackDollar } from "react-icons/fa6";
import { GrDashboard } from "react-icons/gr";

const Sidebar = ({ isOpen, isMobile, closeSidebar }) => {
  const user = JSON?.parse(sessionStorage?.getItem("user")) || {};
  const role = (user.role || "").toLowerCase();
  const location = useLocation();

  const [revisitTodayCount, setRevisitTodayCount] = useState(0);
  const [todayPatientCount, setTodayPatientCount] = useState(0);
  const [seniorChat, setSeniorChat] = useState(0);
  const [generalCountOfSeniors, setGeneralCountOfSeniors] = useState(0);
  const [generalCountOfJunior, setGeneralCountOfJunior] = useState(0);

  useEffect(() => {
    let mounted = true;

    const fetchTodayPatient = async () => {
      try {
        const response = await axios.get("/patient/today-patient");
        const validPatients = response.data.response?.filter(
          (patient) => patient !== null,
        );
        if (mounted) {
          setTodayPatientCount(validPatients.length);
        }
      } catch (error) {
        console.error(error);
      }
    };

    const fetchRevisit = async () => {
      try {
        const response = await axios.get("/patient/todayRevisitCount");
        if (mounted) setRevisitTodayCount(response.data.response || 0);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchSeniorChats = async () => {
      try {
        const response = await axios.get("/senior-chat/get-chats");
        const seniorData = response.data.message.filter(
          (item) => item.juniorReplyMessage !== "",
        );
        const juniorData = response.data.message.filter(
          (item) => item.juniorReplyMessage === "",
        );
        if (mounted) {
          setGeneralCountOfSeniors(seniorData.length);
          setGeneralCountOfJunior(juniorData.length);
        }
      } catch (error) {
        console.error(error);
      }
    };

    const fetchNewChatCount = async () => {
      try {
        const response = await axios.get("/review/newChatCount");
        if (mounted) setSeniorChat(response.data?.response || 0);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTodayPatient();
    fetchRevisit();
    fetchSeniorChats();
    fetchNewChatCount();

    const interval = setInterval(() => {
      fetchTodayPatient();
      fetchRevisit();
      fetchSeniorChats();
      fetchNewChatCount();
    }, 120000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  const receptionistSideItems = [
    {
      title: "Patient Information",
      icon: FaUsers,
      route: "/view-patients",
    },
    {
      title: "Bills & Payments",
      icon: GiCash,
      route: "/bills-and-payments",
    },
    {
      title: "Rehab Bill",
      icon: TbFileInvoice,
      route: "/rehab-bills",
    },
    {
      title: "Next Review",
      icon: MdEditCalendar,
      route: "/next-reviews",
    },
  ];

  const SrDoctorSideItems = [
    {
      title: (
        <div className="flex items-center gap-2">
          <span>Today patient</span>
          <span className="bg-sky-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {todayPatientCount}
          </span>
        </div>
      ),
      icon: MdOutlineToday,
      route: "/today-patients",
    },

    // {
    //   title: "Dashboard",
    //   icon: GrDashboard,
    //   route: "/consultant-dashboard",
    // },
    {
      title: "View Patients",
      icon: FaUsersViewfinder,
      route: "/view-patients",
    },
    {
      title: "Bills & Payments",
      icon: GiCash,
      route: "/bills-and-payments",
    },
    // {
    //   title: "Rehab Bill",
    //   icon: TbFileInvoice,
    //   route: "/rehab-bills",
    // },
    {
      title: (
        <div className="flex flex-col">
          <span>Consultant Physio</span>
          <span className="text-xs text-slate-500">Recommendation</span>
        </div>
      ),
      icon: MdRateReview,
      route: "/physio-recommendation",
      badge: seniorChat,
    },
    {
      title: "Upcoming Reviews",
      icon: FaRedo,
      route: "/next-reviews",
    },
    {
      title: "Booked Appointments",
      icon: FaUserDoctor,
      route: "/booked-appointment",
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <span>Chat</span>
          <span className="bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            {generalCountOfSeniors || 0}
          </span>
        </div>
      ),
      icon: IoChatbubbleEllipsesOutline,
      route: "/consultant-chat",
    },
    // {
    //   title: "Attendance",
    //   icon: FaCalendarCheck,
    //   route: "/attendance",
    // },
    // {  
    //   title: "Salary",
    //   icon: FaSackDollar,
    //   route: "/salary",
    // },
    // {
    //   title: "Attendance Data",
    //   icon: FaCalendarCheck,
    //   route: "/attendance-data",
    // },
    // {
    //   title: "Account Deletetion Tickets",
    //   icon: RiDeleteBin6Line,
    //   route: "/account-deletetion-tickets",
    // },
  ];

  const JrDoctorSideItems = [
    {
      title: (
        <div className="flex items-center gap-2">
          <span>Today patient</span>
          <span className="bg-rose-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {todayPatientCount}
          </span>
        </div>
      ),
      icon: MdOutlineToday,
      route: "/today-patients",
    },
    {
      title: "Patient Information",
      icon: FaUsersViewfinder,
      route: "/view-patients",
    },
    {
      title: "Bills & Payments",
      icon: GiCash,
      route: "/bills-and-payments",
    },
    {
      title: "Rehab Bill",
      icon: TbFileInvoice,
      route: "/rehab-bills",
    },
    {
      title: "Ask Opinion",
      icon: IoChatbubblesOutline,
      route: "/ask-opinion",
    },
    {
      title: (
        <div className="flex flex-col">
          <span>Consultant Physio</span>
          <span className="text-xs text-slate-500">Recommendation</span>
        </div>
      ),
      icon: MdRateReview,
      route: "/physio-recommendation",
      badge: seniorChat,
    },
    {
      title: "Upcoming Appointments",
      icon: FaRedo,
      route: "/next-reviews",
    },
    {
      title: "Booked Appointments",
      icon: FaUserDoctor,
      route: "/booked-appointment",
    },
    {
      title: (
        <div className="flex items-center gap-2">
          <span>Chats</span>
          <span className="bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            {generalCountOfJunior || 0}
          </span>
        </div>
      ),
      icon: FaCommentDots,
      route: "/all-chats",
    },
  ];

  const menuItems =
    role === "receptionist"
      ? receptionistSideItems
      : role === "consultant-physio"
        ? SrDoctorSideItems
        : role === "junior-physio"
          ? JrDoctorSideItems
          : [];

  const activeClasses =
    "bg-gradient-to-r from-sky-600/10 to-cyan-100 text-sky-800 font-semibold";

  return (
    <>
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={closeSidebar}
        />
      )}
      <aside
        className={`${
          isMobile
            ? "fixed top-16 left-0 z-50 h-[calc(100vh-4rem)] w-64 bg-white shadow-2xl border-r border-gray-200 transition-transform duration-300"
            : "sticky top-16 left-0 h-[calc(100vh-4rem)] border-r border-gray-100 bg-white shadow-sm transition-all duration-300"
        } ${
          isMobile
            ? isOpen
              ? "translate-x-0"
              : "-translate-x-full"
            : isOpen
              ? "w-64"
              : "w-20"
        }`}
        aria-hidden={isMobile ? !isOpen : false}
      >
        <div className="flex flex-col h-full overflow-y-auto py-6 px-3 space-y-2">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.route;
            const showLabel = isMobile || isOpen;
            return (
              <NavLink
                key={index}
                to={item.route}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                  isActive ? activeClasses : "text-slate-700 hover:bg-slate-100"
                }`}
                onClick={() => {
                  if (isMobile) closeSidebar();
                }}
              >
                <div className="text-xl text-slate-600">
                  <item.icon />
                </div>
                {showLabel ? (
                  <span className="text-sm leading-snug">{item.title}</span>
                ) : null}
                {item.badge && showLabel && (
                  <span className="ml-auto bg-rose-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
