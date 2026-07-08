import React, { useState, useEffect } from "react";
import axios from "../../utils/Axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

const TreatmentTracker = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listeningField, setListeningField] = useState(null);
  const [isReminderVisible, setIsReminderVisible] = useState(false);
  const [formData, setFormData] = useState({
    patientID: id,
    date: "",
    pain: "",
    prescription: "",
    modalities: "",
    diagnosis: "",
    comments: "",
  });
  const [data, setData] = useState([]);
  const [editingEntry, setEditingEntry] = useState(null);
  const [numberOfDays, setNumberOfDays] = useState(0);

  const userRole = sessionStorage.getItem("userRole");
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      patientID: id,
      date: "",
      pain: "",
      prescription: "",
      modalities: "",
      diagnosis: "",
      comments: "",
    }));
    setData([]);
    setEditingEntry(null);
    getTreatmentTrackerData();
  }, [id]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleVoiceInput = (field) => {
    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in this browser.");
      return;
    }

    if (listeningField === field && recognition) {
      recognition.stop();
      setListeningField(null);
      toast.info("Voice recognition stopped.");
      return;
    }

    if (recognition && listeningField && listeningField !== field) {
      recognition.stop();
    }

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListeningField(field);
    toast.success("Listening... Speak now 🎤");
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFormData((prev) => ({
        ...prev,
        [field]: prev[field] ? `${prev[field]} ${transcript}` : transcript,
      }));
    };

    recognition.onerror = () => {
      toast.error("Voice input failed. Please try again.");
      setListeningField(null);
    };

    recognition.onend = () => {
      setListeningField(null);
    };
  };

  const postTreatmentData = async () => {
    if (editingEntry) {
      await updateTreatmentData();
    } else {
      try {
        const { date, pain, prescription, comments, diagnosis, modalities } =
          formData;

        if (!date || !pain || !diagnosis || !comments || !modalities) {
          toast.error("Please fill in all fields");
          return;
        }

        const painValue = Number(pain);
        if (painValue < 1 || painValue > 10) {
          toast.error("Pain value should be between 1 and 10.");
          return;
        }

        const existingEntry = data.find((entry) => entry.date === date);
        if (existingEntry) {
          toast.error("An entry with the same date already exists.");
          return;
        }

        await axios.post("/patient/new-treatment", {
          patientID: formData.patientID,
          date,
          painScale: painValue,
          diagnosis,
          comments,
          modalities,
          prescription,
        });

        toast.success("Treatment data posted successfully");
        resetForm();
        getTreatmentTrackerData();
      } catch (err) {
        console.error("Error posting treatment data", err);
        toast.error("Error posting treatment data");
      }
    }
  };

  const updateTreatmentData = async () => {
    try {
      const { date, pain, comments, diagnosis, prescription, modalities } =
        formData;

      if (!date || !pain || !modalities || !diagnosis || !comments) {
        toast.error("Please fill in all fields");
        return;
      }

      const painValue = Number(pain);
      if (painValue < 1 || painValue > 10) {
        toast.error("Pain value should be between 1 and 10.");
        return;
      }

      await axios.put(
        `/patient/updateTreatmentTracker/${editingEntry.treatmentID}`,
        {
          patientID: formData.patientID,
          date,
          painScale: painValue,
          prescription,
          diagnosis,
          modalities,
          comments,
        }
      );

      toast.success("Treatment data updated successfully");
      resetForm();
      setEditingEntry(null);
      getTreatmentTrackerData();
    } catch (err) {
      toast.error("Error updating treatment data");
    }
  };

  const resetForm = () => {
    setFormData({
      patientID: formData.patientID,
      date: "",
      pain: "",
      prescription: "",
      diagnosis: "",
      modalities: "",
      comments: "",
    });
  };

  const getTreatmentTrackerData = async () => {
    try {
      const res = await axios.get(`/patient/getTreatmentTracker/${id}`);
      const sortedData = res.data.response.treatmentData.sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      );

      setNumberOfDays(res.data.response.noOfDays || 0);
      setData(sortedData);
    } catch (err) {
      console.error("Error fetching treatment tracker data", err);
    }
  };

  const handleEditClick = (entry) => {
    setFormData({
      patientID: entry.patientID,
      date: entry.date,
      pain: entry.painScale,
      comments: entry.comments,
      diagnosis: entry.diagnosis,
      modalities: entry.modalities,
      prescription: entry.prescription,
    });
    setEditingEntry(entry);
  };

  const handleRemove = async (item) => {
    try {
      await axios.delete(`/patient/delete/${item.treatmentID}`);
      toast.success("Treatment data deleted successfully");
      getTreatmentTrackerData();
    } catch (error) {
      toast.error("Error deleting treatment data");
    }
  };

  const chartData = data.map((entry) => ({
    date: entry.date,
    painScale: entry.painScale,
  }));

  const getBarColor = (pain) => {
    if (pain <= 3) return "#10b981"; // green
    if (pain <= 6) return "#f59e0b"; // yellow
    return "#ef4444"; // red
  };

  useEffect(() => {
    if (
      parseInt(numberOfDays - 1) === data.length ||
      parseInt(numberOfDays) === data.length
    ) {
      setIsReminderVisible(true);
    } else {
      setIsReminderVisible(false);
    }
  }, [numberOfDays, data.length]);

  const handleCloseReminder = () => {
    setIsReminderVisible(false);
  };

  const getMicButtonClass = (field) => {
    const isListening = listeningField === field;
    return `
    p-2 rounded-xl transition-all duration-300 shadow-sm
    ${
      isListening
        ? "bg-red-500 text-white animate-pulse ring-4 ring-red-100 scale-110"
        : "bg-indigo-50 text-indigo-600 hover:bg-slate-200 hover:text-indigo-700"
    }
  `;
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen p-8 selection:bg-indigo-100 selection:text-indigo-900 font-sans animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8 translate-y-0.5">
          <div className="flex items-center gap-5">
            <button
              onClick={() => navigate(-1)}
              className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-400 hover:text-indigo-600 hover:scale-110 active:scale-95 transition-all duration-300 group"
            >
              <Icon icon="mdi:arrow-left" className="text-xl group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1.5 font-bold text-[10px] tracking-widest text-indigo-500 uppercase">
                <Icon icon="mdi:clipboard-text-play" /> SESSION TRACKING
              </div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none flex items-center gap-3">
                Treatment Tracker
                <span className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full font-black animate-pulse shadow-sm tracking-wide">
                  PATIENT ID: {id}
                </span>
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="bg-white/50 backdrop-blur-sm border border-slate-200 px-5 py-2.5 rounded-2xl flex items-center gap-3 shadow-sm group hover:border-indigo-200 transition-colors">
              <Icon icon="mdi:calendar-range" className="text-slate-400 text-lg group-hover:text-indigo-500" />
              <div className="text-right">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Last Update</p>
                <p className="text-sm font-black text-slate-700">{today}</p>
              </div>
            </div>
          </div>
        </header>

        {isReminderVisible && (
          <div className="p-5 bg-indigo-600 text-white rounded-[2rem] shadow-xl relative overflow-hidden animate-in slide-in-from-top-4 duration-500">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-400/20 blur-3xl pointer-events-none"></div>
             <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                    <Icon icon="mdi:email-check" className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg uppercase tracking-tight leading-none">Feedback Goal Ready</h3>
                    <p className="text-indigo-100/80 text-xs font-bold mt-1">Please never forget to collect the final feedback from this patient.</p>
                  </div>
                </div>
                <button
                  onClick={handleCloseReminder}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors active:scale-90"
                >
                  <Icon icon="mdi:close-circle" className="text-2xl" />
                </button>
             </div>
          </div>
        )}

        {/* --- FORM SECTION --- */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <div className="bg-white rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden group/form">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6 border-b border-indigo-50/10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2.5 bg-indigo-600 rounded-xl shadow-[0_0_15px_rgba(79,70,229,0.3)]">
                  <Icon icon={editingEntry ? "mdi:calendar-edit" : "mdi:plus-circle"} className="text-white text-xl" />
                </div>
                <div>
                   <h2 className="text-xl font-bold text-white uppercase tracking-wider">{editingEntry ? "Modify Session Data" : "Log New Session"}</h2>
                   <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5">Capture progress for each interaction</p>
                </div>
              </div>
              {editingEntry && (
                <button onClick={resetForm} className="text-[10px] font-black uppercase text-indigo-400 hover:text-indigo-300 transition-colors tracking-widest border border-indigo-400/30 px-4 py-1.5 rounded-full backdrop-blur-sm bg-indigo-400/5">Cancel Editing</button>
              )}
            </div>

            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2.5 flex flex-col">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Session Date</label>
                  <div className="relative group/input">
                    <input
                      type="date"
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      max={today}
                      required
                    />
                    <Icon icon="mdi:calendar-today" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover/input:text-indigo-500 transition-colors text-xl" />
                  </div>
                </div>

                <div className="space-y-2.5 flex flex-col">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Pain Intensity (1-10)</label>
                  <div className="relative group/input">
                    <input
                      type="number"
                      min="1"
                      max="10"
                      placeholder="Scale of 1 to 10"
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-black placeholder:uppercase"
                      name="pain"
                      value={formData.pain}
                      onChange={handleInputChange}
                      required
                    />
                    <Icon icon="mdi:lightning-bolt" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover/input:text-red-500 transition-colors text-xl" />
                  </div>
                </div>

                <div className="space-y-2.5 flex flex-col">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Clinical Diagnosis</label>
                  <div className="flex items-center gap-3 relative group/input">
                    <div className="relative flex-1 group/field">
                      <input
                        type="text"
                        className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-black placeholder:uppercase"
                        name="diagnosis"
                        value={formData.diagnosis}
                        placeholder={listeningField === "diagnosis" ? "Listening..." : "Diagnosis Detail"}
                        onChange={handleInputChange}
                        required
                      />
                      <Icon icon="mdi:medical-bag" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover/field:text-indigo-500 transition-colors text-xl" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVoiceInput("diagnosis")}
                      className={getMicButtonClass("diagnosis")}
                    >
                      <Icon icon="mdi:microphone" className="text-xl" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Session Plan (Prescription)</label>
                  <div className="flex items-center gap-3">
                    <div className="relative flex-1 group/field">
                      <input
                        type="text"
                        className={`w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-black placeholder:uppercase ${
                          userRole === "junior-physio" && "cursor-not-allowed text-slate-400"
                        }`}
                        name="prescription"
                        placeholder={listeningField === "prescription" ? "Listening..." : "Session Plan"}
                        value={formData.prescription}
                        onChange={handleInputChange}
                        disabled={userRole === "junior-physio"}
                      />
                      <Icon icon="mdi:file-document-edit" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover/field:text-indigo-500 transition-colors text-xl" />
                    </div>
                    {userRole !== "junior-physio" && (
                      <button
                        type="button"
                        onClick={() => handleVoiceInput("prescription")}
                        className={getMicButtonClass("prescription")}
                      >
                        <Icon icon="mdi:microphone" className="text-xl" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Therapeutic Modalities</label>
                  <div className="flex items-center gap-3">
                    <div className="relative flex-1 group/field">
                      <input
                        type="text"
                        className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-black placeholder:uppercase"
                        name="modalities"
                        placeholder={listeningField === "modalities" ? "Listening..." : "Modalities Used"}
                        value={formData.modalities}
                        onChange={handleInputChange}
                        required
                      />
                      <Icon icon="mdi:waves" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover/field:text-indigo-500 transition-colors text-xl" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVoiceInput("modalities")}
                      className={getMicButtonClass("modalities")}
                    >
                      <Icon icon="mdi:microphone" className="text-xl" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Therapist Comments & Observation</label>
                <div className="flex items-start gap-4">
                  <div className="relative flex-1 group/field">
                    <textarea
                      className="w-full h-28 p-5 pl-12 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all text-slate-800 font-bold placeholder:text-slate-300 placeholder:font-black placeholder:uppercase resize-none"
                      name="comments"
                      value={formData.comments}
                      onChange={handleInputChange}
                      placeholder={listeningField === "comments" ? "Voice Recognition Active... Speak now" : "Detailed observations..."}
                      required
                    />
                    <Icon icon="mdi:comment-quote" className="absolute left-4 top-5 text-slate-400 group-hover/field:text-emerald-500 transition-colors text-xl" />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleVoiceInput("comments")}
                    className={getMicButtonClass("comments")}
                  >
                    <Icon icon="mdi:microphone" className="text-xl" />
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  className="bg-slate-900 hover:bg-indigo-700 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg hover:shadow-indigo-200 active:scale-95 flex items-center gap-3"
                  onClick={postTreatmentData}
                >
                  {editingEntry ? (
                    <>Update Session Data <Icon icon="mdi:check-all" className="text-xl" /></>
                  ) : (
                    <>Log Session Result <Icon icon="mdi:plus-thick" className="text-xl" /></>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* --- VISUALIZATION & HISTORY --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* PAIN TREND CHART */}
          <div className="lg:col-span-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
             <div className="bg-white p-8 rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 relative overflow-hidden group/chart">
                <div className="flex justify-between items-center mb-8">
                   <div>
                      <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight leading-none mb-1.5 flex items-center gap-2">
                        <Icon icon="mdi:chart-line" className="text-indigo-500" /> Pain Trend Analysis
                      </h2>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Visualizing intensity REGRESSION over time</p>
                   </div>
                   <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Good
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div> Caution
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div> Severe
                   </div>
                </div>

                {data.length > 0 ? (
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fontSize: 9, fontWeight: 900, fill: '#94a3b8', textTransform: 'uppercase'}}
                          interval={0}
                          angle={-10}
                        />
                        <YAxis 
                          domain={[0, 10]} 
                          ticks={[0, 5, 10]} 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fontSize: 9, fontWeight: 900, fill: '#94a3b8'}} 
                        />
                        <Tooltip 
                           cursor={{fill: '#f8fafc'}}
                           contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                           itemStyle={{color: '#f8fafc'}}
                        />
                        <Bar dataKey="painScale" barSize={32} radius={[6, 6, 6, 6]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getBarColor(entry.painScale)} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-72 flex flex-col items-center justify-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                    <Icon icon="mdi:chart-scatter-plot-hexbin" className="text-5xl text-slate-200 mb-3" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Insufficient data for analysis</p>
                  </div>
                )}
             </div>
          </div>

          <div className="lg:col-span-12 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 pb-16">
            <div className="bg-white rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden group/history">
               <div className="px-8 py-7 border-b border-slate-50 flex items-center gap-4">
                  <div className="p-3 bg-slate-900 rounded-2xl shadow-[0_10px_20px_-5px_rgba(0,0,0,0.2)]">
                    <Icon icon="mdi:history" className="text-white text-2xl" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight leading-none">Session History</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1.5">Detailed timeline of patient recovery</p>
                  </div>
               </div>

               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-slate-50/50 text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">
                       <th className="px-8 py-5 border-b border-slate-50">#</th>
                       <th className="px-8 py-5 border-b border-slate-50">Session Date</th>
                       <th className="px-8 py-5 border-b border-slate-50">VAS</th>
                       <th className="px-8 py-5 border-b border-slate-50">Plan & diagnosis</th>
                       <th className="px-8 py-5 border-b border-slate-50">Modalities</th>
                       <th className="px-8 py-5 border-b border-slate-50">Observations</th>
                       <th className="px-8 py-5 border-b border-slate-50 text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                     {data.map((item, index) => (
                       <tr key={index} className="hover:bg-indigo-50/30 transition-all group/row">
                         <td className="px-8 py-6 font-black text-slate-300 group-hover/row:text-indigo-400 transition-colors uppercase tabular-nums">{index + 1}</td>
                         <td className="px-8 py-6">
                            <span className="text-slate-800 font-bold bg-slate-100 px-3 py-1 rounded-lg text-sm tabular-nums tracking-tight whitespace-nowrap">{item.date}</span>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex flex-col items-center justify-center">
                               <span className={`text-xl font-black tabular-nums transition-colors`} style={{color: getBarColor(item.painScale)}}>
                                 {item.painScale}
                               </span>
                               <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter leading-none mt-1">Scale</span>
                            </div>
                         </td>
                         <td className="px-8 py-6 max-w-xs">
                            <div className="flex flex-col gap-1.5">
                               <p className="text-slate-800 font-bold text-sm tracking-tight leading-tight uppercase underline decoration-indigo-200 underline-offset-4">{item.diagnosis}</p>
                               <p className="text-[10px] text-slate-400 font-bold italic truncate group-hover/row:whitespace-normal transition-all">{item.prescription || "No instructions logged"}</p>
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex flex-wrap gap-1.5">
                               {item.modalities.split(/[,\/\\-]/).map((part, i) => (
                                 <span key={i} className="text-[9px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md uppercase tracking-wide">
                                   {part.trim()}
                                 </span>
                               ))}
                            </div>
                         </td>
                         <td className="px-8 py-6">
                            <p className="text-xs text-slate-600 font-medium leading-relaxed italic max-w-xs line-clamp-2 group-hover/row:line-clamp-none transition-all">"{item.comments}"</p>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex items-center justify-end gap-2">
                               <button 
                                 onClick={() => handleEditClick(item)}
                                 className="p-2.5 bg-sky-50 text-sky-600 rounded-xl hover:bg-sky-600 hover:text-white hover:scale-110 active:scale-90 transition-all shadow-sm"
                                 title="Modify Session"
                               >
                                 <Icon icon="mdi:circle-edit-outline" className="text-xl" />
                               </button>
                               <button 
                                 onClick={() => handleRemove(item)}
                                 className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white hover:scale-110 active:scale-90 transition-all shadow-sm"
                                 title="Discard Entry"
                               >
                                 <Icon icon="mdi:delete-sweep-outline" className="text-xl" />
                               </button>
                            </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
                 {data.length === 0 && (
                   <div className="py-24 text-center">
                     <div className="inline-flex p-6 bg-slate-50 rounded-full mb-4">
                        <Icon icon="mdi:clipboard-off-outline" className="text-6xl text-slate-200" />
                     </div>
                     <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No treatment history detected</p>
                     <p className="text-slate-300 text-xs mt-2 font-medium">Add a new session log above to begin tracking.</p>
                   </div>
                 )}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentTracker;
