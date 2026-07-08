import React, { useEffect, useState, useRef } from "react";
import axios from "../utils/Axios";
import logo from "../assets/logo/logo-transparent.png";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label,
} from "recharts";

import { useReactToPrint } from "react-to-print";
import { Icon } from "@iconify/react";
// command
const Summery = ({ patient, isPatientView = false }) => {
  const [prescribe, setPrescribe] = useState({});

  const [treatment, setTreatment] = useState([]);
  const [schedule, setSchedule] = useState({});
  const [tracker, setTracker] = useState([]);
  const [inputEl, setInputEl] = useState("");
  const [summery, setSummery] = useState("");
  const printRef = useRef();

  const handleAddSummery = () => {
    if (inputEl === "") return;
    setSummery([...summery, inputEl]);
    setInputEl("");
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef, // ✅ updated API
  });

  useEffect(() => {
    const getPrescriptionData = async () => {
      try {
        const response = await axios.get(
          `/prescribe/patient/${patient.patientID}`
        );

        setPrescribe(response.data.response[0]);
      } catch (err) {
        console.log(err);
      }
    };

    const getTreatmentData = async () => {
      try {
        const response = await axios.get(
          `/patient/getTreatmentTracker/${patient.patientID}`
        );
        const sortedData = response.data.response.treatmentData.sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        setTreatment(sortedData);
      } catch (err) {
        console.log(err);
      }
    };

    const getExerciseSchedule = async () => {
      try {
        const response = await axios.get(
          `/exercise-schedule/get-one/${patient.patientID}`
        );
        setSchedule(response.data.response?.exercises);
        console.log(response.data.response?.exercises);
      } catch (err) {
        console.log(err);
      }
    };

    const getExerciseTracker = async () => {
      try {
        const response = await axios.get(
          `/patient/getExerciseTracker/${patient.patientID}`
        );
        setTracker(response.data.response);
      } catch (err) {
        console.log(err);
      }
    };

    if (patient) {
      getPrescriptionData();
      getTreatmentData();
      getExerciseSchedule();
      getExerciseTracker();
    }
  }, [patient]);

  if (!patient) {
    return <div>No patient data available</div>;
  }

  const createGradient = (ctx, chartArea) => {
    if (!chartArea) return;
    const { top, bottom } = chartArea;

    // Create a linear gradient
    const gradient = ctx.createLinearGradient(0, top, 0, bottom);

    // Add color stops for the gradient
    gradient.addColorStop(0, "red"); // Top color
    gradient.addColorStop(0.5, "yellow"); // Middle color
    gradient.addColorStop(1, "green"); // Bottom color

    return gradient;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
    const year = date.getFullYear();
    return `${day} - ${month} - ${year}`;
  };

  const chartData = treatment.map((entry) => ({
    date: formatDate(entry.date),
    painScale: entry.painScale,
  }));

  const options = {
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => `Pain Scale: ${tooltipItem.raw}`,
        },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
        },
        ticks: {
          autoSkip: true,
          maxTicksLimit: 10,
        },
      },
      y: {
        title: {
          display: true,
          text: "Pain Scale",
        },
        min: 0,
        max: 10,
        ticks: {
          stepSize: 2,
        },
      },
    },
  };
  return (
    <div className="">
      <div ref={printRef} className="p-2">
        <div className="flex max-md:flex-col p-2 gap-5 bg-[#0069CF] items-center justify-center rounded-md text-white">
          <div className="flex items-center w-1/2 justify-center">
            <img src={logo} alt="logo" />
          </div>
          <div className="flex flex-col space-y-2 my-4 max-md:text-center">
            <h1 className="text-2xl font-bold">SKS Hospital </h1>
            <p className="text-base font-medium tracking-widest capitalize">
              {" "}
              # 23, SKS Hospital Road,
              <br /> Alagapuram, Salem – 4.
              <br />
              Tamil Nadu 636004
            </p>{" "}
          </div>
        </div>

        <div className="flex justify-center text-3xl mt-6 font-semibold text-black">
          <h1>Patient Discharge Summary</h1>
        </div>

        <div className="flex lg:flex-row flex-col gap-2 w-full">
          {/* Personal Information */}
          <section className="my-6 max-lg:w-full w-1/2">
            <table className="border border-gray-300 divide-y divide-gray-200 border-collapse w-full">
              <thead>
                <th
                  className="py-2 bg-[#0069CF] text-white text-xl"
                  colSpan={2}
                >
                  Personal Information
                </th>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {Object.entries({
                  Name: patient.name,
                  "Patient ID": patient.patientID,
                  Age: patient.age,
                  Gender: patient.gender,
                  Height: patient.height ? `${patient.height} cm` : null,
                  Weight: patient.weight ? `${patient.weight} kg` : null,
                  "Contact No": patient.contactNo,
                  Address: patient.address
                    ? patient.address.split(",").map((part, index) => (
                        <div key={index}>
                          {part
                            .trim()
                            .split(" ")
                            .map((word, i) => (
                              <div key={i}>
                                {word.length > 10
                                  ? word
                                      .match(/.{1,15}/g)
                                      .map((segment, j) => (
                                        <div key={j}>{segment}</div>
                                      ))
                                  : word}
                              </div>
                            ))}
                        </div>
                      ))
                    : null,
                  Occupation: patient.occupation,
                  Disability: patient.disability,
                  "Guardian Name": patient.gaurdianName,
                })
                  .filter(([_, value]) => value) // Filter out entries where value is empty, null, or undefined
                  .map(([key, value]) => (
                    <tr
                      key={key}
                      className="border-b border-gray-300 text-black"
                    >
                      <td className="px-3 py-2 font-semibold text-lg border-2 border-gray-300">
                        {key}
                      </td>
                      <td className="px-3 py-2 bg-gray-100 text-lg font-medium capitalize">
                        {value}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </section>

          {/* Prescription Details */}
          {prescribe && (
            <section className="my-6 max-lg:w-full w-1/2">
              <table className="border border-gray-300 divide-y divide-gray-200 border-collapse w-full">
                <thead>
                  <th
                    className="py-2 bg-[#0069CF] text-white text-xl"
                    colSpan={2}
                  >
                    Prescription
                  </th>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {Object.entries({
                    "Assessment Date": prescribe.assesmentDate
                      ? new Date(prescribe.assesmentDate).toLocaleDateString()
                      : "N/A",
                    Contraindication: prescribe.contraindication || "N/A",
                    "Follow Up": prescribe.followUp || "N/A",
                    "Home Advice": prescribe.homeAdvice || "N/A",
                    "Next Review": prescribe.nextReview
                      ? new Date(prescribe.nextReview).toLocaleDateString()
                      : "N/A",
                    "Number of Days": prescribe.noOfDays || "N/A",
                    "Treatment Plan": prescribe.treatmentPlan || "N/A",
                  })
                    .filter(([_, value]) => value !== "N/A")
                    .map(([key, value]) => (
                      <tr
                        key={key}
                        className="border-b border-gray-300 text-black"
                      >
                        <td className="px-3 py-2 font-semibold text-lg border-2 border-gray-300 ">
                          {key}
                        </td>
                        <td className="px-3 bg-gray-100 py-2 text-lg font-medium text-left capitalize">
                          {value}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </section>
          )}
        </div>

        {/* Exercises */}
        {prescribe?.exercises && prescribe?.exercises.length > 0 && (
          <section className="">
            <h2 className="text-2xl text-center font-bold mb-2 text-black">
              Exercises
            </h2>
            <div className="overflow-scroll hidden-scrollbar">
              <table className="overflow-x-scroll min-w-full divide-y divide-gray-200">
                <thead className="text-nowrap">
                  <tr>
                    <th className="px-6 py-2 bg-pink-500 text-white text-left font-semibold   tracking-wider text-lg">
                      Name
                    </th>
                    <th className="px-6 py-2 bg-pink-500 text-white text-left font-semibold   tracking-wider text-lg">
                      Reps
                    </th>
                    <th className="px-6 py-2 bg-pink-500 text-white text-left font-semibold   tracking-wider text-lg">
                      Sets
                    </th>
                    <th className="px-6 py-2 bg-pink-500 text-white text-left font-semibold   tracking-wider text-base">
                      No. of Days
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y-2 divide-gray-300 font-medium">
                  {prescribe.exercises.map((exercise, index) => (
                    <tr key={index} className="border border-collapse">
                      <td className="px-6 py-2 text-lg border border-slate-300 font-medium whitespace-nowrap">
                        {exercise.name}
                      </td>
                      <td className="px-6 py-2 text-lg border border-slate-300 font-medium whitespace-nowrap">
                        {exercise.reps}
                      </td>
                      <td className="px-6 py-2 text-lg border border-slate-300 font-medium whitespace-nowrap">
                        {exercise.sets}
                      </td>
                      <td className="px-6 py-2 text-lg border border-slate-300 font-medium whitespace-nowrap">
                        {exercise.noOfDays}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {/* Treatment History */}
        {treatment && treatment.length > 0 && (
          <section className="my-8 hidden-scrollbar ">
            <h1 className="text-2xl text-center font-bold mb-2 text-black">
              Treatment History
            </h1>
            <div className="overflow-x-scroll hidden-scrollbar">
              <div className="overflow-x-auto">
                <table className="table-auto min-w-full divide-y divide-gray-300">
                  <thead>
                    <tr>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        S No
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Date
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Pain
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Diagnosis
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Prescription
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Modalities
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Comments
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 font-normal">
                    {treatment.map((item, index) => (
                      <tr key={index}>
                        <td className="px-2 py-2 text-center text-sm border">
                          {index + 1}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border whitespace-nowrap">
                          {formatDate(item.date)}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border">
                          {item.painScale}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border">
                          {item.diagnosis}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border">
                          {item.prescription}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border">
                          {item.modalities}
                        </td>
                        <td className="px-2 py-2 text-center text-sm border">
                          {item.comments}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
        {/* Treatment Graph*/}
        {treatment.length > 0 && (
          <div className="w-full my-6 flex items-center justify-center">
            <div className="w-full h-96 rounded-2xl bg-white shadow-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date">
                    <Label value="Date" offset={-5} position="insideBottom" />
                  </XAxis>
                  <YAxis
                    domain={[0, 10]}
                    label={{
                      value: "Pain Scale",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="painScale"
                    fill="url(#colorGradient)"
                    barSize={40}
                  />
                  <defs>
                    <linearGradient
                      id="colorGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9} />{" "}
                      {/* red */}
                      <stop
                        offset="50%"
                        stopColor="#facc15"
                        stopOpacity={0.9}
                      />{" "}
                      {/* yellow */}
                      <stop
                        offset="95%"
                        stopColor="#22c55e"
                        stopOpacity={0.9}
                      />{" "}
                      {/* green */}
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Trainer exercise schedule & tracker */}
        {schedule && schedule.length > 0 && (
          <section className="my-8 hidden-scrollbar overflow-x-scroll">
            <div>
              <h1 className="text-2xl text-center font-bold mb-2 text-black">
                Exercise Schedule
              </h1>
              <div className="overflow-x-auto">
                <table className="w-full bg-white border border-gray-300 table-auto">
                  <thead>
                    <tr className="bg-gray-200 border-b">
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        S No
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Exercise Type
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Exercise Name
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Reps
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Sets
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Days/Week
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Total Weeks
                      </th>
                      <th className="px-2 py-2 bg-violet-600 text-white text-center text-sm font-semibold tracking-wide">
                        Target Muscle & Joint
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {schedule
                      ?.filter(
                        (item) =>
                          item.exerciseName ||
                          item.exerciseType ||
                          item.reps ||
                          item.sets ||
                          item.muscleJoint ||
                          item.totalWeeks ||
                          item.weekDays
                      )
                      .map((item, index) => (
                        <tr key={index} className="border">
                          <td className="px-2 py-2 text-center text-sm border">
                            {index + 1 || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.exerciseType || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.exerciseName || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.reps || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.sets || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.weekDays || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.totalWeeks || "N/A"}
                          </td>
                          <td className="px-2 py-2 text-center text-sm border">
                            {item.muscleJoint || "N/A"}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Summery data */}
        {summery && (
          <div className="mt-2 mb-4 p-4 bg-gray-200 rounded-md">
            <h2 className="text-xl font-semibold mb-2 text-black">Summary:</h2>
            <p className="font-medium text-lg text-black">
              {summery.join(", ")}
            </p>
          </div>
        )}
      </div>

      {/* Add summery feature */}
      <div className="flex flex-wrap gap-4 mt-4">
        {!isPatientView && (
          <>
            <input
              type="text"
              placeholder="Summary (optional)"
              value={inputEl}
              onChange={(e) => setInputEl(e.target.value)}
              className="bg-inputbg px-3 py-2 rounded-lg border border-slate-500 outline-none"
            />
            <button
              onClick={handleAddSummery}
              className="bg-teal-700 text-white p-2 rounded-lg"
            >
              Add Summary
            </button>
          </>
        )}
        <button
          onClick={handlePrint}
          className="bg-teal-700 text-white p-2 rounded-lg"
          title="Download Summary"
        >
          <Icon icon="mdi:arrow-collapse-down" width="24" height="24" />
        </button>
      </div>
    </div>
  );
};

export default Summery;
