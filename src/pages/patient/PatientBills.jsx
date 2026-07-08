import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { FiFileText } from "react-icons/fi";
import Summery from "../../components/Summery";
import BillView from "../staffs/BillView";

const PatientBills = () => {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("bills");

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
        if (!userData || !userData.patientID) return;
        
        const res = await Axios.get(`/patient/get-patient-id/${userData.patientID}`);
        if (res.data) {
          setPatient(res.data.response);
        }
      } catch (err) {
        console.error("Failed to fetch patient details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatient();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-6xl mx-auto animate-fade-in pb-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
          <FiFileText size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Bills & Summary</h1>
          <p className="text-gray-500">View and download your treatment summary and invoices</p>
        </div>
      </div>

      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("bills")}
          className={`pb-4 px-2 font-semibold transition-colors relative ${activeTab === "bills" ? "text-emerald-600" : "text-gray-500 hover:text-gray-700"}`}
        >
          My Bills
          {activeTab === "bills" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-t-full"></span>}
        </button>
        <button
          onClick={() => setActiveTab("summary")}
          className={`pb-4 px-2 font-semibold transition-colors relative ${activeTab === "summary" ? "text-emerald-600" : "text-gray-500 hover:text-gray-700"}`}
        >
          Treatment Summary
          {activeTab === "summary" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-500 rounded-t-full"></span>}
        </button>
      </div>

      <div className="mt-6">
        {activeTab === "bills" && (
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm overflow-hidden">
             {patient ? (
               <BillView patientDetails={patient} patientIdProp={patient.patientID} />
             ) : (
               <p className="text-gray-500 text-center">Failed to load patient information.</p>
             )}
          </div>
        )}

        {activeTab === "summary" && (
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm overflow-hidden">
            {patient ? (
              <Summery patient={patient} isPatientView={true} />
            ) : (
              <p className="text-gray-500 text-center">Failed to load patient information.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientBills;
