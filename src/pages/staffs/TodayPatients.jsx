import React, { useEffect, useState } from "react";
import { Select } from "antd";
import Axios from "../../utils/Axios";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const { Option } = Select;

const TodayPatients = () => {
  const [todayPatient, setTodayPatient] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState("All");

  const getTodayPatient = async () => {
    try {
      setLoading(true);
      const res = await Axios.get("/patient/today-patient");
      setTodayPatient(res.data.response);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getTodayPatient();
  }, []);

  const filteredPatients = todayPatient.filter((patient) =>
    selectedType === "All" ? true : patient.type === selectedType
  );

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "text-green-700 bg-green-100";
      case "Incomplete":
        return "text-red-700 bg-red-100";
      case "Partial":
      default:
        return "text-orange-700 bg-orange-100";
    }
  };

  const bgColorGenerate = (balanceAmount) => {
    if (balanceAmount === 0) {
      return "bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group/card";
    } else if (balanceAmount > 0) {
      return "bg-white border border-red-50 shadow-sm hover:shadow-xl transition-all duration-300 group/card";
    } else {
      return "bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group/card";
    }
  };

  const billStatus = (balanceAmount) => {
    if (balanceAmount === 0) {
      return "Paid";
    } else if (balanceAmount > 0) {
      return "Pending";
    } else {
      return "No bill";
    }
  };

  const billColor = (balanceAmount) => {
    if (balanceAmount === 0) {
      return "bg-green-500 text-white";
    } else if (balanceAmount > 0) {
      return "bg-red-500 text-white";
    } else {
      return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 text-slate-900">
      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <p className="text-lg font-semibold animate-pulse">Loading...</p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="bg-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.6em] text-slate-600 font-semibold">
              Daily Overview
            </p>
            <h1 className="text-4xl font-bold mt-3">Today Patients</h1>
            <p className="text-slate-300 mt-2 max-w-2xl leading-relaxed">
              All the patients visiting today are listed below. Hover over any
              card to reveal more information and quickly navigate to their
              files.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              {["All", "General", "Rehab"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-2xl border border-white/30 text-xs font-semibold tracking-wide transition ${
                    selectedType === type
                      ? "bg-white text-slate-900 shadow-lg"
                      : "hover:bg-white/10"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </header>

          <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPatients.length ? (
              filteredPatients.map((patient) => (
                <article
                  key={patient.patientID}
                  className={`relative rounded-[2rem] overflow-hidden ${
                    bgColorGenerate(patient.balanceAmount)
                  }`}
                >
                  {/* Status Indicator Bar */}
                  <div className={`absolute top-0 left-0 w-full h-1.5 ${
                    patient.balanceAmount === 0 ? "bg-emerald-500" : patient.balanceAmount > 0 ? "bg-red-500" : "bg-slate-300"
                  }`} />
                  <div className="p-6 space-y-5">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-slate-700 font-semibold">
                          {patient.patientID}
                        </p>
                        <h2 className="text-2xl font-semibold">{patient.name}</h2>
                        <p className="text-sm text-slate-600 mt-1 font-medium">
                          {patient.reasonForVisit || "Case details pending"}
                        </p>
                      </div>
                      <div className="rounded-full bg-white/20 p-3">
                        <Icon
                          icon={
                            patient.gender?.toLowerCase() === "male"
                              ? "mdi:account-cowboy-hat"
                              : "mdi:account-tie-woman"
                          }
                          width="26"
                          height="26"
                          className={`text-${
                            patient.gender?.toLowerCase() === "male"
                              ? "sky"
                              : "pink"
                          }-400`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold">
                          Contact
                        </p>
                        <p className="font-semibold text-slate-800">
                          {patient.contactNo || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-700 font-semibold">
                          Age
                        </p>
                        <p className="font-semibold text-slate-800">
                          {patient.age || "—"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-slate-700">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          patient.type === "Rehab"
                            ? "bg-red-500/20 text-red-700"
                            : "bg-emerald-500/20 text-emerald-700"
                        }`}
                      >
                        {patient.type || "General"}
                      </span>
                      <span
                        className={`${getStatusClass(patient?.status)} px-3 py-1 rounded-full text-[11px]`}
                      >
                        {patient?.status || "Partial"}
                      </span>
                      <span
                        className={`${billColor(
                          patient?.balanceAmount
                        )} px-3 py-1 rounded-full text-[11px]`}
                      >
                        {billStatus(patient?.balanceAmount)}
                      </span>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Link
                        to={`/view-patients/${patient.patientID}`}
                        className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all active:scale-95"
                      >
                        <Icon icon="mdi:account-edit" className="text-base" />
                        Edit
                      </Link>
                      <Link
                        to={`/patient-overview/${patient.patientID}`}
                        className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95 shadow-sm"
                      >
                        <Icon icon="mdi:eye" className="text-base text-indigo-500" />
                        Overview
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full text-center text-xl text-red-400">
                No patients available for today.
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default TodayPatients;
