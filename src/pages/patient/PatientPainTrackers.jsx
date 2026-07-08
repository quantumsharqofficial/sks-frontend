import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { FiActivity } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const PatientPainTrackers = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrackerData = async () => {
      try {
        const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
        if (!userData || !userData.patientID) {
          navigate("/patient/login");
          return;
        }

        const res = await Axios.get(`/patient/getTreatmentTracker/${userData.patientID}`);
        
        // Handle double-nested structure and extract treatmentData
        const payload = res.data?.response || res.data || {};
        const rawData = payload.treatmentData || (Array.isArray(payload) ? payload : []);
        
        // Format data for recharts
        const formattedData = rawData
          .filter(item => item.painScale !== undefined && item.painScale !== null)
          .map((item) => {
            const dateObj = new Date(item.date || item.createdAt);
            return {
              date: dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
              painScale: Number(item.painScale),
              diagnosis: item.diagnosis,
              comments: item.comments,
              fullDate: dateObj.toLocaleDateString(),
            };
          });

        setData(formattedData);
      } catch (err) {
        console.error("Failed to fetch pain tracker data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrackerData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
          <FiActivity size={20} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Pain Tracker</h2>
      </div>

      {data.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 text-center shadow-sm border border-gray-100">
          <p className="text-gray-500">No pain tracking records found yet.</p>
        </div>
      ) : (
        <>
          {/* Chart Card */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Pain Scale Over Time</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: "#9ca3af" }} 
                    domain={[0, 10]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: 'transparent'}}
                  />
                  <Bar dataKey="painScale" radius={[6, 6, 0, 0]}>
                    {data.map((entry, index) => {
                      let color = "#ef4444"; // red for > 6
                      if (entry.painScale <= 3) color = "#22c55e"; // green
                      else if (entry.painScale <= 6) color = "#f97316"; // orange
                      
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* History List */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Recent Logs</h3>
            <div className="space-y-4">
              {[...data].reverse().map((item, index) => (
                <div key={index} className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg
                    ${item.painScale > 7 ? 'bg-red-100 text-red-600' : 
                      item.painScale > 4 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                    {item.painScale}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{item.fullDate}</h4>
                    <p className="text-sm text-gray-500 mt-1">{item.comments || item.diagnosis || "Routine check-in."}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PatientPainTrackers;
