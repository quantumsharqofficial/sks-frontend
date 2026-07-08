import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import Axios from "../../utils/Axios";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  ComposedChart,
  Line,
} from "recharts";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ConsultantDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await Axios.get("/dashboard/consultant-data");
        setData(response.data.response);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const handleDownloadExport = async () => {
    try {
      setDownloading(true);
      const response = await Axios.get("/report/full-export", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Physio_Full_Report_${new Date().toISOString().split("T")[0]}.xlsx`,
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Report downloaded successfully");
    } catch (error) {
      console.error("Error downloading report:", error);
      toast.error("Failed to download report");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <Icon
          icon="mdi:loading"
          className="animate-spin text-5xl text-purple-600 mb-4"
        />
        <p className="text-gray-500 font-medium text-lg">
          Loading Dashboard Data...
        </p>
      </div>
    );
  }

  if (!data) return null;

  const {
    stats,
    payments,
    vasAlerts,
    vasImprovements,
    registrationGrowth,
    staffList,
    diagnosisStats,
    typeStats,
    assessmentTypeStats,
  } = data;
  const typeStatsDisplay = (typeStats || []).filter(
    (d) => (d?.name || "").toLowerCase() !== "unknown",
  );
  const totalAssessmentCount = (assessmentTypeStats || []).reduce(
    (s, d) => s + d.count,
    0,
  );
  const assessmentTypeData = (assessmentTypeStats || []).map((d) => ({
    ...d,
    share: totalAssessmentCount
      ? Math.round((d.count / totalAssessmentCount) * 100)
      : 0,
  }));

  // Pie chart data for today's patients
  const pieData = [
    { name: "Today's Patient Load", value: stats.todayPatients },
    {
      name: "Other Active Capacity",
      value: Math.max(0, stats.totalPatients - stats.todayPatients),
    },
  ];
  const COLORS = ["#4f46e5", "#10b981"];

  // Bar chart data for demographics
  const barData = [
    {
      name: "Male",
      total: stats.demographics.male,
      above60: stats.demographics.maleAbove60,
    },
    {
      name: "Female",
      total: stats.demographics.female,
      above60: stats.demographics.femaleAbove60,
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-[#f8fafc] min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="w-full max-w-7xl mx-auto space-y-6">
        {/* --- BRANDED HEADER --- */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-2 w-2 bg-indigo-600 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600/80">
                LIVE CONSULTANT PORTAL
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none mb-2">
              Physio Analytics Dashboard
            </h1>
            <p className="text-slate-500 font-medium text-sm flex items-center gap-1.5">
              <Icon icon="mdi:chart-arc" className="text-indigo-400" />
              Real-time patient load & critical metrics for{" "}
              <span className="text-slate-800 font-bold underline decoration-indigo-300 underline-offset-4">
                today's sessions
              </span>
              .
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex bg-slate-100 p-1.5 rounded-2xl shadow-inner border border-slate-200/50">
              <button
                onClick={() => setActiveTab(0)}
                className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === 0
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab(1)}
                className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === 1
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-400 hover:text-slate-700"
                }`}
              >
                Analytics V2
              </button>
            </div>
            <div className="hidden sm:flex group bg-white px-5 py-3 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 items-center gap-3 transition-all hover:shadow-md cursor-default">
              <div className="p-2 bg-indigo-50 rounded-xl group-hover:scale-110 transition-transform">
                <Icon
                  icon="mdi:calendar-month"
                  className="text-indigo-600 text-lg"
                />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                  Current Date
                </p>
                <p className="text-sm font-black text-slate-700">
                  {new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            {/* <button
              onClick={handleDownloadExport}
              disabled={downloading}
              className="group bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 px-6 py-3 rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center gap-3 border border-indigo-500/20"
            >
              <div className="p-1.5 bg-white/20 rounded-lg group-hover:rotate-12 transition-transform">
                <Icon
                  icon={downloading ? "mdi:loading" : "mdi:file-excel"}
                  className={`text-white text-xl ${
                    downloading ? "animate-spin" : ""
                  }`}
                />
              </div>
              <span className="text-sm font-black text-white uppercase tracking-wider">
                {downloading ? "Generating..." : "Download Full Report"}
              </span>
            </button> */}
          </div>
        </header>

        {activeTab === 0 ? (
          <>
            {/* --- 1. PRIORITY ONE: CRITICAL VAS ALERTS --- */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-800 relative group/alerts">
                {/* Dark Glow Effect */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[100px] pointer-events-none group-hover/alerts:bg-red-500/20 transition-all duration-700"></div>

                <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 px-8 py-6 flex items-center justify-between border-b border-white/5 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-1">
                      <div className="p-2.5 bg-red-600 rounded-xl shadow-[0_0_20px_rgba(220,38,38,0.4)] relative">
                        <Icon
                          icon="mdi:alert-octagram"
                          className="text-white text-2xl animate-[spin_4s_linear_infinite]"
                        />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                        Critical Reviews Required
                      </h2>
                      <p className="text-red-400/80 text-[10px] font-bold uppercase tracking-[0.15em] mt-0.5">
                        VAS Levels are not dropping as expected
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-4 py-1.5 bg-red-500/10 border border-red-500/30 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                      <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.1em]">
                        Immediate Priority
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8 relative z-10">
                  {vasAlerts.length === 0 ? (
                    <div className="text-center py-16 bg-slate-800/20 rounded-[2rem] border border-white/5">
                      <div className="inline-flex p-5 bg-emerald-500/10 rounded-full mb-4">
                        <Icon
                          icon="mdi:check-decagram-outline"
                          className="text-emerald-400 text-6xl opacity-50"
                        />
                      </div>
                      <p className="text-slate-300 font-medium text-xl">
                        All treatments are currently optimized.
                      </p>
                      <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">
                        Great work from the team!
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {vasAlerts.map((alert) => (
                          <div
                            key={alert.patientID}
                            onClick={() =>
                              navigate(`/treatment-tracker/${alert.patientID}`)
                            }
                            className="bg-white/[0.03] hover:bg-white/[0.07] transition-all cursor-pointer p-6 rounded-3xl border border-white/5 flex justify-between items-center group/card hover:-translate-y-1 active:scale-[0.98]"
                          >
                            <div className="flex items-center gap-5">
                              <div className="w-16 h-16 bg-slate-800 group-hover/card:bg-red-950/30 rounded-2xl flex items-center justify-center transition-all duration-500 border border-white/5 group-hover/card:border-red-500/20 group-hover/card:rotate-3">
                                <Icon
                                  icon="mdi:account-eye"
                                  className="text-slate-500 group-hover/card:text-red-400 text-3xl transition-colors"
                                />
                              </div>
                              <div>
                                <p className="text-white font-black text-xl leading-none uppercase mb-1.5 tracking-wide group-hover/card:text-red-50 group-hover/card:underline decoration-red-500/40 underline-offset-4">
                                  {alert.name}
                                </p>
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 bg-slate-800 rounded text-[9px] font-black text-slate-500 uppercase tracking-widest border border-white/5">
                                    ID: {alert.patientID}
                                  </span>
                                  <span className="text-[10px] font-bold text-red-500/80 uppercase tracking-tighter italic">
                                    {alert.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-end">
                              <div className="relative">
                                <p className="text-4xl font-black text-white leading-none mb-1 tabular-nums group-hover/card:text-red-500 transition-colors">
                                  {alert.lastVAS}
                                </p>
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse border border-slate-900"></div>
                              </div>
                              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
                                Pain Scale
                              </p>
                              <div className="mt-2 flex gap-1 items-center">
                                {alert.previousVAS
                                  .slice(0, 3)
                                  .reverse()
                                  .map((v, i) => (
                                    <div
                                      key={i}
                                      className="w-4 h-1 bg-slate-700 rounded-full"
                                    ></div>
                                  ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* --- 2. PRIORITY TWO: PENDING PAYMENTS --- */}
              <section className="lg:col-span-8 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
                <div className="bg-white rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden h-full flex flex-col group/payments">
                  <div className="px-8 py-7 border-b border-slate-50 flex flex-wrap justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-indigo-600 rounded-2xl shadow-[0_10px_20px_-5px_rgba(79,70,229,0.3)]">
                        <Icon
                          icon="mdi:currency-inr"
                          className="text-white text-2xl"
                        />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight leading-none">
                          Payments & Billing
                        </h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1.5">
                          Ensuring clinic operational flow
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100/50 group-hover/payments:border-indigo-100 transition-all">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.1em] mb-1">
                          Total Outstanding
                        </p>
                        <p className="text-xl font-black text-red-600 tabular-nums leading-none">
                          ₹{payments?.totalPending?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 max-h-[500px] overflow-y-auto custom-scrollbar">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-slate-50/50 sticky top-0 z-10 backdrop-blur-sm">
                            <th className="px-8 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-50">
                              Patient Details
                            </th>
                            <th className="px-8 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] text-right border-b border-slate-50">
                              Balance Due
                            </th>
                            <th className="px-8 py-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] text-center border-b border-slate-50">
                              Portal Action
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {(payments.topPendingBills || []).map((bill) => (
                            <tr
                              key={bill.billID}
                              className="hover:bg-indigo-50/30 transition-all group/row"
                            >
                              <td className="px-8 py-5">
                                <div className="flex flex-col">
                                  <span className="text-base font-bold text-slate-800 uppercase tracking-wide group-hover/row:text-indigo-700 transition-colors leading-none mb-1.5">
                                    {bill.name}
                                  </span>
                                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">
                                    ID: {bill.patientID}
                                  </span>
                                </div>
                              </td>
                              <td className="px-8 py-5 text-right">
                                <div className="text-base font-black text-slate-900 flex flex-col leading-none">
                                  <span className="tabular-nums">
                                    ₹{bill.balanceAmount.toLocaleString()}
                                  </span>
                                  <span className="text-[9px] text-slate-400 uppercase font-bold mt-1 tracking-widest">
                                    Awaiting clearing
                                  </span>
                                </div>
                              </td>
                              <td className="px-8 py-5 text-center">
                                <Link
                                  to={`/bills-and-payments/${bill.patientID}`}
                                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-indigo-700 text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest shadow-sm hover:shadow-indigo-200 active:scale-95"
                                >
                                  Open Profile{" "}
                                  <Icon
                                    icon="mdi:arrow-right"
                                    className="text-sm"
                                  />
                                </Link>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {(payments.topPendingBills || []).length === 0 && (
                        <div className="py-20 text-center">
                          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
                            All invoices are settled
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* --- 3. PATIENT LOAD STATS --- */}
              <section className="lg:col-span-4 flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-700 delay-500">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 relative overflow-hidden group/load">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full"></div>
                  <h3 className="text-[11px] font-black text-slate-400 uppercase mb-6 tracking-[0.2em] flex items-center gap-2">
                    <Icon icon="mdi:update" className="text-indigo-500" />{" "}
                    Today's Load Efficiency
                  </h3>
                  <div className="h-44 w-full relative mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={4}
                          dataKey="value"
                          stroke="none"
                        >
                          {pieData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            borderRadius: "15px",
                            border: "none",
                            boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                            fontSize: "11px",
                            fontWeight: "bold",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-black text-slate-800 leading-none">
                        {stats.todayPatients}
                      </span>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-5 px-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                    <div className="text-center group-hover/load:scale-105 transition-transform">
                      <p className="text-2xl font-black text-indigo-600 leading-none mb-1 tabular-nums">
                        {stats.todayPatients}
                      </p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        Today
                      </p>
                    </div>
                    <div className="w-[1px] h-8 bg-slate-200"></div>
                    <div className="text-center group-hover/load:scale-105 transition-transform">
                      <p className="text-2xl font-black text-emerald-600 leading-none mb-1 tabular-nums">
                        {stats.totalPatients}
                      </p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-wrap">
                        Master
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border border-slate-800 flex-1 group/demographics">
                  <h3 className="text-[11px] font-black text-slate-500 uppercase mb-8 tracking-[0.2em] flex items-center gap-2">
                    <Icon icon="mdi:account-group" className="text-slate-400" />{" "}
                    Patient Demographics
                  </h3>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        layout="vertical"
                        data={barData}
                        margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          horizontal={true}
                          vertical={false}
                          stroke="#ffffff08"
                        />
                        <XAxis
                          type="number"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 9,
                            fontWeight: 900,
                            fill: "#64748b",
                          }}
                        />
                        <YAxis
                          dataKey="name"
                          type="category"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 9,
                            fontWeight: 900,
                            fill: "#64748b",
                            textTransform: "uppercase",
                          }}
                          width={60}
                        />
                        <Tooltip
                          cursor={{ fill: "#ffffff03" }}
                          contentStyle={{
                            background: "#0f172a",
                            border: "1px solid #ffffff10",
                            borderRadius: "12px",
                            fontSize: "10px",
                          }}
                        />
                        <Legend
                          iconType="circle"
                          wrapperStyle={{
                            paddingTop: 15,
                            fontSize: 9,
                            fontWeight: 900,
                            textTransform: "uppercase",
                          }}
                        />
                        <Bar
                          dataKey="total"
                          name="Overall"
                          fill="#10b981"
                          radius={[0, 4, 4, 0]}
                          barSize={18}
                        />
                        <Bar
                          dataKey="above60"
                          name="Above 60"
                          fill="#f59e0b"
                          radius={[0, 4, 4, 0]}
                          barSize={18}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>
            </div>

            {/* --- 4. ACHIEVEMENT ZONE: POSITIVE RECOVERY --- */}
            <section className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-700 pb-10">
              <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-800 relative group/improvement">
                {/* Success Glow Effect */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-600/10 blur-[100px] pointer-events-none group-hover/improvement:bg-emerald-500/20 transition-all duration-700"></div>

                <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 px-8 py-6 flex items-center justify-between border-b border-white/5 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover/improvement:rotate-12 transition-transform">
                      <Icon
                        icon="mdi:trophy-variant"
                        className="text-white text-2xl"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2">
                        Positive Recovery Zone
                      </h2>
                      <p className="text-emerald-400/80 text-[10px] font-bold uppercase tracking-[0.15em] mt-0.5">
                        Rewarding therapists for clinical progress (VAS &gt;= 3)
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:flex px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full items-center gap-2">
                    <Icon
                      icon="mdi:star"
                      className="text-emerald-500 text-xs animate-pulse"
                    />
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.1em]">
                      Quality Outcomes
                    </span>
                  </div>
                </div>

                <div className="p-8 relative z-10">
                  {vasImprovements.length === 0 ? (
                    <div className="text-center py-16 bg-slate-800/20 rounded-[2rem] border border-white/5">
                      <div className="inline-flex p-5 bg-slate-700/20 rounded-full mb-4">
                        <Icon
                          icon="mdi:chart-timeline-variant"
                          className="text-slate-500 text-6xl opacity-30"
                        />
                      </div>
                      <p className="text-slate-400 font-medium text-lg">
                        Monitoring recovery trends...
                      </p>
                      <p className="text-slate-600 text-xs mt-1 uppercase tracking-widest font-bold">
                        Patients in high recovery will appear here
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {vasImprovements.map((patient) => (
                          <div
                            key={patient.patientID}
                            onClick={() =>
                              navigate(
                                `/treatment-tracker/${patient.patientID}`,
                              )
                            }
                            className="bg-white/[0.03] hover:bg-white/[0.08] p-6 rounded-[2rem] border border-white/5 flex flex-col items-center text-center group/pcard hover:border-emerald-500/30 transition-all active:scale-[0.98] cursor-pointer"
                          >
                            <div className="relative mb-4">
                              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center group-hover/pcard:scale-110 transition-transform">
                                <Icon
                                  icon="mdi:human-handsup"
                                  className="text-emerald-400 text-3xl"
                                />
                              </div>
                              <div className="absolute -top-2 -right-2 bg-emerald-500 text-slate-900 w-8 h-8 rounded-full flex items-center justify-center border-4 border-slate-900">
                                <span className="text-[10px] font-black">
                                  -
                                  {patient.previousInitialVAS - patient.lastVAS}
                                </span>
                              </div>
                            </div>

                            <p className="font-black text-white uppercase tracking-wide leading-tight mb-1 truncate w-full group-hover/pcard:text-emerald-400">
                              {patient.name}
                            </p>

                            <div className="flex items-center gap-1.5 mb-5">
                              <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                              <span className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">
                                Steady Drop
                              </span>
                            </div>

                            <div className="w-full py-3 bg-emerald-500/10 rounded-2xl flex flex-col items-center border border-emerald-500/10 group-hover/pcard:bg-emerald-500/20 transition-colors">
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-black text-emerald-400 leading-none tabular-nums">
                                  {patient.lastVAS}
                                </span>
                                <span className="text-[10px] font-black text-emerald-600/60 uppercase">
                                  VAS
                                </span>
                              </div>
                              <span className="text-[8px] font-bold text-slate-500 uppercase mt-1 tracking-widest">
                                Current Level
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-6">
            {/* Analytics Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {/* Patients by Type */}
              <div className="bg-white rounded-4xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 h-full">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-none mb-1">
                      Patients by Type
                    </h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Total: {stats.totalPatients}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-sm bg-indigo-500"></span>{" "}
                      Count
                    </span>
                  </div>
                </div>
                <div className="h-64">
                  {typeStatsDisplay && typeStatsDisplay.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        layout="vertical"
                        data={typeStatsDisplay}
                        margin={{ top: 0, right: 30, left: 10, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          horizontal={false}
                          stroke="#f1f5f9"
                        />
                        <XAxis
                          type="number"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 10,
                            fill: "#94a3b8",
                            fontWeight: 700,
                          }}
                          allowDecimals={false}
                        />
                        <YAxis
                          dataKey="name"
                          type="category"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 10,
                            fill: "#475569",
                            fontWeight: 700,
                          }}
                          width={120}
                        />
                        <Tooltip
                          cursor={{ fill: "#f8fafc" }}
                          contentStyle={{
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 10px 15px -3px rgba(0,0,0,0.08)",
                            fontSize: "11px",
                            fontWeight: 700,
                          }}
                          formatter={(value) => [`${value} patients`, "Count"]}
                        />
                        <Bar
                          dataKey="patients"
                          name="Patients"
                          radius={[0, 6, 6, 0]}
                          barSize={20}
                          background={{ fill: "#f8fafc" }}
                        >
                          {(typeStatsDisplay || []).map((entry, index) => {
                            const colors = [
                              "#6366f1",
                              "#10b981",
                              "#f59e0b",
                              "#ef4444",
                              "#84cc16",
                              "#06b6d4",
                              "#f97316",
                            ];
                            return (
                              <Cell
                                key={`cell-${index}`}
                                fill={colors[index % colors.length]}
                              />
                            );
                          })}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                      <Icon
                        icon="mdi:chart-bar"
                        className="text-4xl mb-2 opacity-30"
                      />
                      <p className="text-xs font-bold uppercase tracking-widest">
                        No type data yet
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Assessments by Type */}
              <div className="bg-white rounded-4xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 h-full">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-none mb-1">
                      Assessments by Type
                    </h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Distribution & Share
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-sm bg-indigo-500"></span>{" "}
                      Count
                    </span>
                  </div>
                </div>
                <div className="h-64">
                  {assessmentTypeData && assessmentTypeData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart
                        data={assessmentTypeData}
                        margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 10,
                            fill: "#475569",
                            fontWeight: 700,
                          }}
                        />
                        <YAxis
                          type="number"
                          axisLine={false}
                          tickLine={false}
                          tick={{
                            fontSize: 10,
                            fill: "#94a3b8",
                            fontWeight: 700,
                          }}
                          allowDecimals={false}
                        />
                        <Tooltip
                          cursor={{ fill: "#f8fafc" }}
                          contentStyle={{
                            borderRadius: "14px",
                            border: "1px solid #e2e8f0",
                            boxShadow: "0 10px 15px -3px rgba(0,0,0,0.08)",
                            fontSize: "11px",
                            fontWeight: 700,
                          }}
                          formatter={(value, name) => {
                            if (name === "Count")
                              return [`${value} items`, "Count"];
                            if (name === "Share") return [`${value}%`, "Share"];
                            return [value, name];
                          }}
                        />
                        <Legend
                          wrapperStyle={{
                            fontSize: 10,
                            fontWeight: 900,
                            textTransform: "uppercase",
                          }}
                        />
                        <Bar
                          dataKey="count"
                          name="Count"
                          radius={[4, 4, 0, 0]}
                          barSize={20}
                          background={{ fill: "#f8fafc" }}
                        >
                          {(assessmentTypeData || []).map((entry, index) => {
                            const colors = [
                              "#3b82f6",
                              "#6366f1",
                              "#10b981",
                              "#f59e0b",
                              "#ef4444",
                              "#84cc16",
                              "#06b6d4",
                              "#f97316",
                              "#a78bfa",
                              "#22d3ee",
                            ];
                            return (
                              <Cell
                                key={`cell-ass-${index}`}
                                fill={colors[index % colors.length]}
                              />
                            );
                          })}
                        </Bar>
                        <Line
                          type="monotone"
                          dataKey="share"
                          name="Share"
                          stroke="#ef4444"
                          strokeWidth={2}
                          dot={{ r: 3, stroke: "#ef4444", fill: "#fff" }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                      <Icon
                        icon="mdi:chart-bar"
                        className="text-4xl mb-2 opacity-30"
                      />
                      <p className="text-xs font-bold uppercase tracking-widest">
                        No assessment data
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {/* REVENUE OPPORTUNITIES */}

              {/* TOP PERFORMING AREAS */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-50 rounded-[2rem] p-6 shadow-[0_10px_40px_-15px_rgba(59,130,246,0.15)] border border-blue-200 flex flex-col h-full">
                <div className="flex justify-between items-center mb-4 w-full">
                  <div>
                    <h3 className="text-[11px] font-black text-blue-900 uppercase tracking-widest">
                      📊 Top Revenue Areas
                    </h3>
                    <p className="text-[8px] text-blue-600 mt-1">
                      By condition type
                    </p>
                  </div>
                  <span className="px-2.5 py-1.5 bg-blue-100 border border-blue-300 rounded-lg text-[9px] font-black text-blue-700 uppercase">
                    {diagnosisStats.length}
                  </span>
                </div>
                <div className="flex-1 space-y-2 mt-4 max-h-[180px] overflow-y-auto custom-scrollbar pr-2">
                  {diagnosisStats.map((diag, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-blue-100"
                    >
                      <span className="text-[9px] font-bold text-slate-700 truncate">
                        {diag.name.slice(0, 18)}
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="w-12 bg-blue-100 rounded-full h-1.5">
                          <div
                            className="bg-blue-500 h-full rounded-full"
                            style={{
                              width: `${Math.min((diag.patients / Math.max(...diagnosisStats.map((d) => d.patients))) * 100, 100)}`,
                            }}
                          ></div>
                        </div>
                        <span className="text-[8px] font-black text-blue-600 w-5 text-right">
                          {diag.patients}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[8px] text-blue-600 font-bold uppercase tracking-widest text-center mt-4 pt-3 border-t border-blue-100/50">
                  Most revenue-generating conditions
                </p>
              </div>

              {/* ACTION ITEMS - URGENT FOLLOW-UPS */}
              <div className="bg-gradient-to-br from-amber-50 to-amber-50 rounded-[2rem] p-6 shadow-[0_10px_40px_-15px_rgba(217,119,6,0.15)] border border-amber-200 flex flex-col h-full">
                <div className="flex justify-between items-center mb-4 w-full">
                  <div>
                    <h3 className="text-[11px] font-black text-amber-900 uppercase tracking-widest">
                      ⚡ Urgent Follow-ups
                    </h3>
                    <p className="text-[8px] text-amber-600 mt-1">
                      Billable activities
                    </p>
                  </div>
                  <span className="px-2.5 py-1.5 bg-amber-100 border border-amber-300 rounded-lg text-[9px] font-black text-amber-700 uppercase">
                    {vasAlerts.slice(0, 5).length}
                  </span>
                </div>
                <div className="flex-1 space-y-2 mt-4 max-h-[180px] overflow-y-auto custom-scrollbar pr-2">
                  {vasAlerts.map((alert, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-100"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] font-bold text-slate-700 truncate">
                          {alert.name.slice(0, 16)}
                        </p>
                        <p className="text-[8px] text-amber-600">
                          VAS: {alert.lastVAS}
                        </p>
                      </div>
                      <span className="text-[8px] bg-amber-100 text-amber-700 px-2 py-1 rounded font-bold ml-2">
                        DUE
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[8px] text-amber-600 font-bold uppercase tracking-widest text-center mt-4 pt-3 border-t border-amber-100/50">
                  Schedule next billable sessions
                </p>
              </div>

              {/* TREATMENT TRACKER */}
              <div className="bg-white rounded-[2rem] p-6 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 h-full">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">
                    📈 Treatment Tracker
                  </h3>
                  <span className="px-2 py-1 bg-slate-50 border border-slate-100 rounded-md text-[9px] font-black text-slate-500 uppercase">
                    7 Days
                  </span>
                </div>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                      data={registrationGrowth}
                      margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis
                        dataKey="day"
                        tick={{
                          fontSize: 10,
                          fill: "#475569",
                          fontWeight: 700,
                        }}
                      />
                      <YAxis
                        tick={{
                          fontSize: 10,
                          fill: "#94a3b8",
                          fontWeight: 700,
                        }}
                        allowDecimals={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "14px",
                          border: "1px solid #e2e8f0",
                          boxShadow: "0 10px 15px -3px rgba(0,0,0,0.08)",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      />
                      <Legend
                        wrapperStyle={{
                          fontSize: 10,
                          fontWeight: 900,
                          textTransform: "uppercase",
                        }}
                      />
                      <Bar
                        dataKey="active"
                        name="Sessions"
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                      />
                      <Line
                        type="monotone"
                        dataKey="new"
                        name="New Patients"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={{ r: 3, stroke: "#ef4444", fill: "#fff" }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      Peak Day
                    </p>
                    <p className="text-sm font-black text-slate-800">
                      {
                        registrationGrowth.reduce(
                          (a, b) => (a.active > b.active ? a : b),
                          { day: "-", active: 0 },
                        ).day
                      }
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      Max Sessions
                    </p>
                    <p className="text-sm font-black text-indigo-600">
                      {Math.max(...registrationGrowth.map((d) => d.active))}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      New Patients
                    </p>
                    <p className="text-sm font-black text-emerald-600">
                      {registrationGrowth.reduce((s, d) => s + d.new, 0)}
                    </p>
                  </div>
                </div>
              </div>

              {/* STAFF EFFICIENCY */}

              {/* PATIENT LIFECYCLE */}
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-50 rounded-[2rem] p-6 shadow-[0_10px_40px_-15px_rgba(99,102,241,0.15)] border border-indigo-200 flex flex-col h-full">
                <div className="flex justify-between items-center mb-4 w-full">
                  <div>
                    <h3 className="text-[11px] font-black text-indigo-900 uppercase tracking-widest">
                      🎯 Conversion Funnel
                    </h3>
                    <p className="text-[8px] text-indigo-600 mt-1">
                      Upgrade opportunities
                    </p>
                  </div>
                  <span className="px-2.5 py-1.5 bg-indigo-100 border border-indigo-300 rounded-lg text-[9px] font-black text-indigo-700 uppercase">
                    {typeStats.length}
                  </span>
                </div>
                <div className="flex-1 space-y-2.5 mt-4 max-h-[180px] overflow-y-auto custom-scrollbar pr-2">
                  {typeStats.map((type, idx) => {
                    const percentage = Math.round(
                      (type.patients / stats.totalPatients) * 100,
                    );
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-bold text-slate-700 truncate">
                            {type.name}
                          </span>
                          <span className="text-[8px] font-black text-indigo-700">
                            {type.patients}
                          </span>
                        </div>
                        <div className="w-full bg-indigo-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-linear-to-r from-indigo-400 to-indigo-600 h-full rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-[8px] text-indigo-600 font-bold uppercase tracking-widest text-center mt-4 pt-3 border-t border-indigo-100/50">
                  Track patient journey & upsell potential
                </p>
              </div>
            </div>

            <div className="flex justify-around gap-6 mt-6">
              {/* Finance Summary Card */}
              <div className="bg-[#84cc16] rounded-4xl p-8 text-white shadow-[0_20px_40px_-15px_rgba(132,204,22,0.4)] relative overflow-hidden h-auto flex flex-col justify-between group isolation-auto mt-6 w-full">
                {/* Card Background Graphics */}
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-linear-to-br from-white/10 to-transparent pointer-events-none"></div>

                <div className="flex justify-between items-start relative z-10 w-full">
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-white/70 mb-1">
                      Pending Billing Overview
                    </h3>
                    <p className="text-3xl font-extrabold tracking-tight leading-none">
                      ₹{payments.totalPending.toLocaleString()}
                    </p>
                    <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mt-1">
                      Total Outstanding
                    </p>
                  </div>
                  <div className="p-2.5 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/20">
                    <Icon
                      icon="mdi:currency-inr"
                      className="text-2xl text-white"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex items-end justify-between mt-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/60 mb-1">
                      Patient Wise Pending
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[10px] font-black text-white/60 uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                        {(payments.topPendingBills || []).length} patients
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="w-24 bg-white/20 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-white h-full rounded-full"
                        style={{
                          width:
                            (payments.topPendingBills || []).length > 0
                              ? "100%"
                              : "0%",
                        }}
                      ></div>
                    </div>
                    <p className="text-[9px] text-white/60 font-bold uppercase tracking-widest">
                      Review dues above
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-4xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 w-full h-auto mt-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">
                    Our Team
                  </h3>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-100 px-2 py-1 rounded-md">
                    {staffList?.length || 0} Staff
                  </span>
                </div>
                <div className="max-h-[220px] overflow-y-auto custom-scrollbar">
                  <div className="divide-y divide-slate-200 divide-dashed">
                    {(staffList || []).map((emp) => (
                      <div
                        key={emp.employee_ID}
                        className="py-4 flex items-center justify-start"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            {emp.photo ? (
                              <img
                                src={emp.photo}
                                alt={emp.name}
                                className="w-12 h-12 rounded-full object-cover border border-slate-200"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-black">
                                {emp.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")
                                  .slice(0, 2)
                                  .toUpperCase()}
                              </div>
                            )}
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-900 rounded-full flex items-center justify-center">
                              <Icon
                                icon="mdi:chevron-right"
                                className="text-white text-sm"
                              />
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800 leading-tight">
                              {emp.name}
                            </p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {emp.work_role || "Mentor"}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {(!staffList || staffList.length === 0) && (
                      <div className="py-4">
                        <p className="text-xs text-slate-400 italic">
                          No staff found
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultantDashboard;
