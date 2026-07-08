import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { FiUser, FiCalendar, FiActivity, FiPhone, FiMail, FiMapPin, FiFileText, FiVideo } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
        if (!userData || !userData.patientID) {
          navigate("/patient/login");
          return;
        }

        const res = await Axios.get(`/patient/get-patient-id/${userData.patientID}`);
        setPatient(res.data.response);
      } catch (err) {
        console.error("Failed to fetch patient details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (!patient) {
    return <div className="p-6 text-center text-gray-500">Failed to load patient data.</div>;
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in pb-20 max-w-4xl mx-auto">
      {/* Header Profile Section */}
      <div className="relative overflow-hidden bg-white/60 backdrop-blur-xl rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-400/20 rounded-full blur-3xl"></div>
        
        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative group cursor-pointer">
            <div className="w-24 h-24 bg-linear-to-tr from-pink-500 to-purple-500 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-xl group-hover:scale-105 transition-transform duration-300">
              {patient?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="absolute inset-0 rounded-full border-4 border-white/50 animate-pulse"></div>
          </div>
          
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-pink-500 mb-1 tracking-wide uppercase">{getGreeting()},</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 tracking-tight">{patient?.name}</h2>
            <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 bg-gray-100/80 rounded-full border border-gray-200">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <p className="text-sm font-semibold text-gray-600 tracking-wider">ID: {patient?.patientID}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div 
          onClick={() => navigate("/patient/appointments")}
          className="group relative overflow-hidden bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-sm border border-indigo-50 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
                <FiCalendar size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Appointments</h3>
              <p className="text-sm text-gray-500 mt-1 font-medium">Schedule & View History</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <span className="text-xl">→</span>
            </div>
          </div>
        </div>

        <div 
          onClick={() => navigate("/patient/pain-trackers")}
          className="group relative overflow-hidden bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-sm border border-rose-50 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
                <FiActivity size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Pain Tracker</h3>
              <p className="text-sm text-gray-500 mt-1 font-medium">Monitor your progress</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 group-hover:bg-rose-600 group-hover:text-white transition-colors">
              <span className="text-xl">→</span>
            </div>
          </div>
        </div>

        <div 
          onClick={() => navigate("/patient/bills")}
          className="group relative overflow-hidden bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-sm border border-emerald-50 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
                <FiFileText size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Bills & Summary</h3>
              <p className="text-sm text-gray-500 mt-1 font-medium">View your invoices</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <span className="text-xl">→</span>
            </div>
          </div>
        </div>

        <div 
          onClick={() => navigate("/patient/videos")}
          className="group relative overflow-hidden bg-white/80 backdrop-blur-lg rounded-3xl p-6 shadow-sm border border-amber-50 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
                <FiVideo size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Exercise Videos</h3>
              <p className="text-sm text-gray-500 mt-1 font-medium">Watch assigned routines</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-400 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <span className="text-xl">→</span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Details Card */}
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"></div>
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
            <FiUser size={20} />
          </div>
          Personal Details
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="mt-1 p-2 bg-blue-50 text-blue-500 rounded-xl"><FiPhone size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Contact</p>
              <p className="text-gray-800 font-semibold text-lg">{patient?.contactNo || "N/A"}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="mt-1 p-2 bg-purple-50 text-purple-500 rounded-xl"><FiMail size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Email</p>
              <p className="text-gray-800 font-semibold text-base truncate max-w-[200px]" title={patient?.email}>{patient?.email || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="mt-1 p-2 bg-green-50 text-green-500 rounded-xl"><FiMapPin size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Address</p>
              <p className="text-gray-800 font-semibold text-base">
                {patient?.streetAddress ? `${patient?.streetAddress}, ${patient?.city}` : (patient?.address || "N/A")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
