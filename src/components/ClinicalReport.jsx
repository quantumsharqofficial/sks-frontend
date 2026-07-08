import React, { useEffect, useState, useRef } from "react";
import Axios from "../utils/Axios";
import logo from "../assets/logo/logo-transparent.png";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { useReactToPrint } from "react-to-print";
import { Icon } from "@iconify/react";

const ClinicalReport = ({ patientID, onPrintComplete }) => {
  const [data, setData] = useState({
    patient: null,
    prescription: null,
    treatmentTracker: [],
    exerciseSchedule: [],
    assessments: {},
    loading: true,
  });

  const contentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef,
    onAfterPrint: onPrintComplete,
  });

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [
          patientRes,
          presRes,
          treatRes,
          exRes,
          rehabRes,
          backRes,
          kneeRes,
          shoulderRes,
          fmsRes,
          balRes,
        ] = await Promise.allSettled([
          Axios.get(`/patient/get-patient-id/${patientID}`),
          Axios.get(`/prescribe/patient/${patientID}`),
          Axios.get(`/patient/getTreatmentTracker/${patientID}`),
          Axios.get(`/exercise-schedule/get-one/${patientID}`),
          Axios.get(`/rehabBasic/patient/${patientID}`),
          Axios.get(`/back/patient/${patientID}`),
          Axios.get(`/knee/patient/${patientID}`),
          Axios.get(`/shoulder-assesment/patient/${patientID}`),
          Axios.get(`/fms/patient/${patientID}`),
          Axios.get(`/balance/patient/${patientID}`),
        ]);

        const assessments = {};
        if (rehabRes.status === "fulfilled")
          assessments.rehab = rehabRes.value.data.response?.[0];
        if (backRes.status === "fulfilled")
          assessments.back = backRes.value.data.response?.[0];
        if (kneeRes.status === "fulfilled")
          assessments.knee = kneeRes.value.data.response?.[0];
        if (shoulderRes.status === "fulfilled")
          assessments.shoulder = shoulderRes.value.data.response?.[0];
        if (fmsRes.status === "fulfilled")
          assessments.fms = fmsRes.value.data.response?.[0];
        if (balRes.status === "fulfilled")
          assessments.balance = balRes.value.data.response?.[0];

        setData({
          patient: patientRes.status === "fulfilled" ? patientRes.value.data.response : null,
          prescription: presRes.status === "fulfilled" ? presRes.value.data.response?.[0] : null,
          treatmentTracker:
            treatRes.status === "fulfilled"
              ? treatRes.value.data.response.treatmentData.sort(
                  (a, b) => new Date(a.date) - new Date(b.date)
                )
              : [],
          exerciseSchedule: exRes.status === "fulfilled" ? exRes.value.data.response?.exercises : [],
          assessments,
          loading: false,
        });
      } catch (error) {
        console.error("Error fetching report data:", error);
        setData((prev) => ({ ...prev, loading: false }));
      }
    };

    if (patientID) fetchAllData();
  }, [patientID]);

  // Trigger print once data is loaded and component is ready
  useEffect(() => {
    if (!data.loading && data.patient && contentRef.current) {
        // We might want to give it a moment for charts to render
        const timer = setTimeout(() => {
            handlePrint();
        }, 1000);
        return () => clearTimeout(timer);
    }
  }, [data.loading, data.patient]);

  if (data.loading) return null;

  const { patient, prescription, treatmentTracker, exerciseSchedule, assessments } = data;

  if (!patient) return <div className="p-10 text-center">Patient not found</div>;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const chartData = treatmentTracker.map((t) => ({
    date: formatDate(t.date),
    pain: t.painScale,
  }));

  return (
    <div className="hidden">
      <div
        ref={contentRef}
        className="p-12 bg-white text-slate-800 font-sans print:block"
        style={{ width: "210mm", minHeight: "297mm", margin: "0 auto" }}
      >
        {/* --- PROFESSIONAL HEADER --- */}
        <header className="flex justify-between items-start border-b-2 border-indigo-600 pb-6 mb-8">
          <div className="flex items-center gap-6">
            <img src={logo} alt="SKS Physio Logo" className="h-20 w-auto" />
            <div>
              <h1 className="text-3xl font-black text-indigo-900 tracking-tight leading-tight">
                SKS Hospital
              </h1>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">
                Advanced Rehabilitation & Sports Medicine
              </p>
            </div>
          </div>
          <div className="text-right text-xs font-medium text-slate-400 leading-relaxed">
           

            <p> # 23, SKS Hospital Road,</p>
            <p>Alagapuram, Salem – 4.</p>
            <p> Tamil Nadu 636004</p>
          </div>
        </header>

        {/* --- REPORT TITLE --- */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-[0.2em] underline underline-offset-8 decoration-indigo-200">
            Clinical Patient Record
          </h2>
        </div>

        {/* --- PATIENT PROFILE BANNER --- */}
        <section className="bg-slate-50 rounded-2xl p-6 grid grid-cols-4 gap-6 mb-8 border border-slate-100">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Patient Name</p>
            <p className="text-base font-black text-slate-800 uppercase">{patient.name}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Age / Gender</p>
            <p className="text-base font-black text-slate-800 uppercase">{patient.age}Y / {patient.gender}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Patient ID</p>
            <p className="text-base font-black text-indigo-700 font-mono tracking-tighter">{patient.patientID}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Report Date</p>
            <p className="text-base font-black text-slate-800">{formatDate(new Date())}</p>
          </div>
        </section>

        <div className="grid grid-cols-12 gap-10">
          {/* --- LEFT COLUMN: CLINICAL DETAILS --- */}
          <div className="col-span-7 space-y-8">
            {/* Diagnosis & Summary */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-indigo-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-wider">
                Clinical Assessment Summary
              </h3>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
                {prescription && (
                  <>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Primary Diagnosis</p>
                      <p className="text-sm font-medium text-slate-700 leading-snug">{prescription.diagonsis || "No diagnosis recorded"}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                       <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Assessment Date</p>
                        <p className="text-xs font-bold text-slate-800">{formatDate(prescription.assesmentDate)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Next Review</p>
                        <p className="text-xs font-bold text-indigo-600">{formatDate(prescription.nextReview)}</p>
                      </div>
                    </div>
                  </>
                )}
                {!prescription && assessments.rehab && (
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Diagnosis (Rehab)</p>
                        <p className="text-sm font-medium text-slate-700 leading-snug">{assessments.rehab.diagnosis}</p>
                    </div>
                )}
              </div>
            </div>

            {/* Assessment Highlights */}
            {Object.keys(assessments).length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-black text-indigo-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-wider">
                  Diagnostic Findings
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {assessments.rehab && (
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <p className="text-[9px] font-black text-indigo-400 uppercase mb-1">Rehab Basic</p>
                      <p className="text-[11px] font-bold text-slate-700">Joint: {assessments.rehab.targetingJoint}</p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5 italic line-clamp-2">{assessments.rehab.treatmentGiven}</p>
                    </div>
                  )}
                  {assessments.back && (
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <p className="text-[9px] font-black text-red-400 uppercase mb-1">Back Assessment</p>
                      <p className="text-[11px] font-bold text-slate-700">Pain Level: {assessments.back.painRating}/10</p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5 italic">{assessments.back.category}</p>
                    </div>
                  )}
                  {assessments.knee && (
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <p className="text-[9px] font-black text-blue-400 uppercase mb-1">Knee Assessment</p>
                      <p className="text-[11px] font-bold text-slate-700">Condition: {assessments.knee.diagnosis}</p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5 italic">Done by: {assessments.knee.assessmentDoneBy}</p>
                    </div>
                  )}
                  {assessments.shoulder && (
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <p className="text-[9px] font-black text-emerald-400 uppercase mb-1">Shoulder Assessment</p>
                      <p className="text-[11px] font-bold text-slate-700">{assessments.shoulder.diagnosis}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Treatment Tracker Table */}
            {treatmentTracker.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-black text-indigo-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-wider">
                  Session History
                </h3>
                <div className="overflow-hidden rounded-xl border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
                        <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Pain</th>
                        <th className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Treatment Given</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {treatmentTracker.slice(-8).map((session, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="px-4 py-2 text-xs font-bold text-slate-700 whitespace-nowrap">{formatDate(session.date)}</td>
                          <td className="px-4 py-2 font-black text-indigo-600 text-sm">{session.painScale}/10</td>
                          <td className="px-4 py-2 text-xs text-slate-500">{session.modalities || session.prescription}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* --- RIGHT COLUMN: VISUALS & HOME EXERCISE --- */}
          <div className="col-span-5 space-y-8">
            {/* Recovery Chart */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-indigo-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-wider">
                Pain Progression
              </h3>
              <div className="h-60 w-full bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorPain" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" hide />
                      <YAxis domain={[0, 10]} orientation="right" tick={{fontSize: 10, fontWeight: 700}} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }} />
                      <Area
                        type="monotone"
                        dataKey="pain"
                        stroke="#4f46e5"
                        strokeWidth={4}
                        fillOpacity={1}
                        fill="url(#colorPain)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-300 uppercase font-black tracking-widest">
                    No progress data
                  </div>
                )}
                <div className="absolute top-4 left-6 flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">VAS Score Journey</span>
                </div>
              </div>
            </div>

            {/* Home Advice & Exercises */}
            <div className="space-y-4">
                 <h3 className="text-sm font-black text-indigo-900 border-l-4 border-indigo-600 pl-3 uppercase tracking-wider">
                    Therapeutic Program
                </h3>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-6">
                    {prescription?.homeAdvice && (
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 flex items-center gap-1.5">
                                <Icon icon="mdi:home-heart" /> Clinical Advice
                            </p>
                            <p className="text-xs font-medium text-slate-600 italic leading-relaxed">
                                "{prescription.homeAdvice}"
                            </p>
                        </div>
                    )}

                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Prescribed Exercises</p>
                        <div className="space-y-3">
                            {exerciseSchedule.length > 0 ? (
                                exerciseSchedule.slice(0, 5).map((ex, i) => (
                                    <div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                                        <div>
                                            <p className="text-xs font-black text-slate-800 uppercase">{ex.exerciseName}</p>
                                            <p className="text-[9px] text-indigo-500 font-bold uppercase mt-0.5">{ex.exerciseType}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-black text-slate-900">{ex.reps} × {ex.sets}</p>
                                            <p className="text-[8px] text-slate-400 uppercase font-bold">Reps × Sets</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-xs text-slate-400 italic">No exercises currently prescribed</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* --- FOOTER & SIGNATURE --- */}
        <footer className="mt-20 pt-10 border-t border-slate-100 flex justify-between items-end">
          <div className="space-y-1">
             <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Clinical Authority</p>
             <p className="text-sm font-black text-slate-800">DR. RAMKUMAR BPT, MIAP.</p>
             <p className="text-[9px] font-medium text-slate-500">Chief Consultant Physiotherapist</p>
          </div>
          <div className="w-64 border-b border-slate-300 pb-2 text-center">
             <p className="text-xs text-slate-300 uppercase font-black tracking-widest">Authorized Signature</p>
          </div>
        </footer>

        <div className="mt-10 text-center">
             <p className="text-[8px] text-slate-300 uppercase font-bold tracking-widest">
                This corresponds to a digital medical record generated bySKS Hospital Information System.
             </p>
        </div>
      </div>
    </div>
  );
};

export default ClinicalReport;
