import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { FiCalendar, FiClock, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const navigate = useNavigate();

  // Form state
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");

  const fetchAppointments = async () => {
    try {
      const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
      if (!userData || !userData.patientID) {
        navigate("/patient/login");
        return;
      }

      // Fetch appointments for this patient
      const res = await Axios.get(`/patient/appointment/${userData.patientID}`);
      let apts = res.data?.response || res.data || [];
      if (!Array.isArray(apts)) apts = [];
      
      // Sort appointments newest first
      apts.sort((a, b) => new Date(b.appointmentDate || b.date) - new Date(a.appointmentDate || a.date));
      
      setAppointments(apts);
    } catch (err) {
      if (err.response?.status !== 404) {
        console.error("Failed to fetch appointments", err);
      } else {
        setAppointments([]); // No appointments found
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [navigate]);

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    try {
      const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
      
      await Axios.post("/patient/booking", {
        patientID: userData.patientID,
        name: userData.name,
        contact: userData.contactNo,
        date,
        appointmentDate: date,
        time,
        reason,
        status: "Pending", // Usually defaults to pending for patient self-booking
      });

      toast.success("Appointment booked successfully!");
      setShowForm(false);
      setDate("");
      setTime("");
      setReason("");
      fetchAppointments();
    } catch (error) {
      toast.error("Failed to book appointment");
      console.error(error);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
            <FiCalendar size={20} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Appointments</h2>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full shadow-md transition-transform active:scale-95"
          >
            <FiPlus size={20} />
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-indigo-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-blue-500"></div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Book New Appointment</h3>
          <form onSubmit={handleBookAppointment} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Date</label>
              <input 
                type="date" 
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Time</label>
              <input 
                type="time" 
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Reason (Optional)</label>
              <textarea 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe your issue..."
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                rows="2"
              ></textarea>
            </div>
            <div className="flex gap-3 pt-2">
              <button 
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={bookingLoading}
                className="flex-1 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-50"
              >
                {bookingLoading ? "Booking..." : "Confirm Book"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-5">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest pl-2 mb-2">Your Appointments</h3>
        {appointments.length === 0 ? (
          <div className="bg-white/60 backdrop-blur-xl rounded-[2rem] p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/80">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCalendar size={32} />
            </div>
            <p className="text-gray-500 font-medium">No appointments found.</p>
            <p className="text-sm text-gray-400 mt-2">Book a new appointment to get started.</p>
          </div>
        ) : (
          appointments.map((apt, index) => {
            const rawDate = apt.appointmentDate || apt.date || apt.createdAt;
            const aptDate = new Date(rawDate);
            const isPast = aptDate < new Date(new Date().setHours(0,0,0,0));
            
            const isScheduled = !isPast;
            const cardBg = isScheduled 
              ? "bg-white/80 hover:bg-white border-indigo-100/50 shadow-sm hover:shadow-xl hover:-translate-y-1" 
              : "bg-gray-50/80 border-gray-100 shadow-sm opacity-75 hover:opacity-100";
            
            const dateBg = isScheduled ? "bg-linear-to-br from-indigo-500 to-purple-600 text-white shadow-lg" : "bg-gray-200 text-gray-500";
            const badgeClass = isScheduled 
              ? "bg-indigo-100 text-indigo-700 border border-indigo-200" 
              : "bg-green-100 text-green-700 border border-green-200";

            return (
              <div key={index} className={`relative overflow-hidden backdrop-blur-xl rounded-[1.5rem] p-5 border transition-all duration-300 group cursor-pointer ${cardBg}`}>
                {/* Decorative background element for upcoming appointments */}
                {isScheduled && (
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-400/10 rounded-full blur-2xl group-hover:bg-indigo-400/20 transition-all"></div>
                )}
                
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    {/* Date Block */}
                    <div className={`w-14 h-16 rounded-2xl flex flex-col items-center justify-center font-bold transition-transform group-hover:scale-105 ${dateBg}`}>
                      <span className="text-[10px] uppercase tracking-widest opacity-90">{aptDate.toLocaleString('default', { month: 'short' })}</span>
                      <span className="text-2xl leading-none mt-0.5">{aptDate.getDate()}</span>
                    </div>
                    
                    {/* Info Block */}
                    <div>
                      <h4 className={`text-lg font-bold ${isScheduled ? 'text-gray-800' : 'text-gray-600'}`}>
                        {apt.reason || apt.type || "General Visit"}
                      </h4>
                      <div className="flex items-center gap-3 mt-1.5">
                        <p className="text-sm font-medium text-gray-500 flex items-center gap-1.5 bg-gray-100/80 px-2.5 py-0.5 rounded-md">
                          <FiClock className={isScheduled ? "text-indigo-400" : "text-gray-400"} size={14} /> 
                          {apt.time || "TBD"}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 ${badgeClass}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                    {apt.status || (isPast ? "Completed" : "Scheduled")}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default PatientAppointments;
