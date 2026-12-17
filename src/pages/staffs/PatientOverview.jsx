import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Axios from "../../utils/Axios.js";
import { resolveVideoUrl } from "../../utils/videoUrl.js";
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
import PieChartWithCounts from "./PieChart.jsx";
import { Icon } from "@iconify/react";

const PatientOverview = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [attachments, setAttachments] = useState([]);

  const [data, setData] = useState([]);
  const [exerciseData, setExerciseData] = useState([]);
  console.log(exerciseData?.exercises?.length);

  const [prescription, setPrescription] = useState([]);
  const [loading, setLoading] = useState(false);
  const [basicRehab, setBasicRehab] = useState("");

  const basicRehabDetails = async () => {
    try {
      const response = await Axios.get(`/rehabBasic/patient/${id}`);

      setBasicRehab(response.data.response[0]);
      // console.log(response.data, "response");
    } catch (error) {
      console.log(error);
    }
  };

  const getPrescriptionData = async () => {
    try {
      const res = await Axios.get(`/prescribe/patient/${id}`);
      setPrescription(res.data.response[0] || []);
    } catch (err) {
      console.error("Error fetching medication data", err);
    }
  };

  const getExerciseData = async () => {
    setLoading(true);
    try {
      const res = await Axios.get(`/exercise-schedule/get-one/${id}`);
      console.log(res.data.response);

      setExerciseData(res.data.response);
    } catch (err) {
      console.error("Error fetching treatment tracker data", err);
    }
  };

  const getTreatmentTrackerData = async () => {
    try {
      const res = await Axios.get(`/patient/getTreatmentTracker/${id}`);
      // Sort data by date in ascending order

      console.log(res);
      const sortedData = res.data.response.treatmentData.sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      );
      console.log(sortedData);

      setData(sortedData);

      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.error("Error fetching treatment tracker data", err);
    }
  };

  useEffect(() => {
    getExerciseData();
    basicRehabDetails();
    getPrescriptionData();
    getTreatmentTrackerData();
  }, [id]);

  const prescribe = [
    {
      title: "Assessment Date",
      value: formatDate(prescription?.assesmentDate),
    },
    { title: "Diagnosis", value: prescription?.diagonsis },
    {
      title: "Contraindication",
      value: prescription?.contraindication,
    },
    { title: "No of Days", value: prescription?.noOfDays },
    { title: "Home Advice", value: prescription?.homeAdvice },
    { title: "Next Review", value: prescription?.nextReview },
    { title: "Follow Up", value: prescription?.followUp },
    { title: "Treatment Plan", value: prescription?.treatmentPlan },
  ];

  //   console.log(exerciseData.exercises);
  // console.log(parq);
  const flattenObject = (obj, parent = "", res = {}) => {
    for (let key in obj) {
      // Skip keys that should not be included
      if (key === "_id" || key === "__v") continue;

      let propName = parent ? `${parent}.${key}` : key;
      if (typeof obj[key] === "object" && obj[key] !== null) {
        flattenObject(obj[key], propName, res);
      } else {
        res[propName] = obj[key];
      }
    }
    return res;
  };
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

  const chartData = data.map((entry) => ({
    date: entry.date,
    painScale: entry.painScale,
  }));
  console.log(chartData);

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

  function formatDate(dateString) {
    if (!dateString) {
      return "";
    }
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day} - ${month} - ${year}`;
  }

  const getAttachments = async () => {
    try {
      const response = await Axios.get("/assessment-attachment/get/" + id);
      setAttachments(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  // Gradient-like color based on pain scale
  const getBarColor = (pain) => {
    if (pain <= 3) return "#10b981"; // green
    if (pain <= 6) return "#f59e0b"; // yellow
    return "#ef4444"; // red
  };
  useEffect(() => {
    getAttachments();
  }, []);

  return (
    <div className="p-4">
      {loading ? (
        <div className="flex justify-center items-center h-[80vh]">
          <p>Loading...</p>
        </div>
      ) : (
        <>
          <div className="flex justify-between max-lg:flex-col gap-4  mb-3 md:mb-4 ml-2">
            <div>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-700 text-white hover:bg-gray-900 duration-200 ease-in-out flex items-center px-4 py-2 rounded-md"
              >
                <Icon icon="mdi:chevron-left" width="24" height="24" />
                Back
              </button>
            </div>
            <div className="max-lg:w-full w-1/3">
              <h1 className="bg-yellow-500 px-4 py-3  text-center text-lg">
                Basic Rehab Assessment
              </h1>
              <div className="overflow-x-auto my-4 flex flex-wrap">
                <table className="w-full border-collapse table-fixed">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Field
                      </th>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Assessment Date
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {formatDate(basicRehab?.assesmentDate)}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Assessment Done By
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.assessmentDoneBy}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Category
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.category}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Contraindications
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.contradiction}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Diagnosis
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.diagnosis}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Follow Up
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.followUp}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Investigation Done
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.investigationDone}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Package
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.package}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Pain Rating
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.painRating}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Review Date
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.reviewDate}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Targeting Joint
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.targetingJoint}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Targeting Muscle
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.targetingMuscle}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-2 text-left font-semibold text-gray-700 border border-gray-300">
                        Treatment Given
                      </th>
                      <td className="p-2 text-left border border-gray-300">
                        {basicRehab?.treatmentGiven}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <PieChartWithCounts
                  totalSessions={prescription.noOfDays}
                  generalSessions={data?.length}
                  rehabSessions={exerciseData?.exercises?.length}
                />
              </div>
            </div>
            <div className="max-lg:w-full w-2/3 overflow-x-scroll">
              {exerciseData?.exercises?.length > 0 && (
                <>
                  <h1 className="bg-yellow-500 px-4 py-3  text-center text-lg">
                    {" "}
                    Exercises Schedule - Rehab
                  </h1>
                  <div className="overflow-x-auto my-4">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-purple-200 text-left">
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            S No
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Exercise Type
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Exercise Name
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Reps
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Sets
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Days / Week
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Total Weeks
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Target Muscles / Joint
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {exerciseData?.exercises?.map((exercise, index) => (
                          <tr
                            key={index}
                            className={`bg-white ${
                              index % 2 === 0 ? "even:bg-gray-50" : ""
                            }`}
                          >
                            <td className="p-3 border border-gray-300 text-center">
                              {index + 1}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {exercise.exerciseType}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {exercise.exerciseName}
                            </td>
                            <td className="p-3 border border-gray-300 text-center">
                              {exercise.reps}
                            </td>
                            <td className="p-3 border border-gray-300 text-center">
                              {exercise.sets}
                            </td>
                            <td className="p-3 border border-gray-300 text-center">
                              {exercise.weekDays}
                            </td>
                            <td className="p-3 border border-gray-300 text-center">
                              {exercise.totalWeeks}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {exercise.muscleJoint}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {data.length > 0 && (
                <>
                  <h1 className="bg-yellow-500 px-4 py-3  text-center text-lg">
                    Treatment Tracker - General
                  </h1>
                  <div className="overflow-x-auto my-4 h-96">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead className="sticky top-0">
                        <tr className="bg-purple-200 text-left">
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            S. No
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Date
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Pain
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Diagnosis
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Prescription
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Modalities
                          </th>
                          <th className="p-3 font-semibold text-gray-700 border border-gray-300">
                            Comments
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {data?.map((item, index) => (
                          <tr key={index} className="bg-white even:bg-gray-50">
                            <td className="p-3 border border-gray-300 text-center">
                              {index + 1}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {formatDate(item.date)}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {item.painScale}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {item.diagnosis}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {item.prescription}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {item.modalities}
                            </td>
                            <td className="p-3 border border-gray-300">
                              {item.comments}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {data && data.length > 0 && (
                <div className="w-full my-6 flex items-center justify-center">
                  <div className="w-full h-96 rounded-2xl bg-white shadow-lg p-4">
                    {/* <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="painScale"
                          name="Pain Scale"
                          fill="#8884d8"
                          radius={[8, 8, 0, 0]}
                          barSize={45} // Controls bar thickness
                        />
                      </BarChart>
                    </ResponsiveContainer> */}
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                          dataKey="date"
                          angle={-45}
                          textAnchor="end"
                          height={80}
                          tick={{ fontSize: 12 }}
                        />
                        <YAxis
                          domain={[0, 10]}
                          ticks={[0, 2, 4, 6, 8, 10]}
                          label={{
                            value: "Pain Scale",
                            angle: -90,
                            position: "insideLeft",
                          }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                          }}
                          formatter={(value) => `Pain: ${value}`}
                        />
                        <Legend />
                        <Bar
                          dataKey="painScale"
                          barSize={30}
                          radius={[8, 8, 0, 0]}
                        >
                          {chartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={getBarColor(entry.painScale)}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mb-6">
            {/* Prescriptions */}
            <div className="w-full border bg-violet-500 rounded-md text-white text-xl text-center py-2">
              <p className="font-semibold ">Prescriptions</p>
            </div>
            <div className="flex justify-between flex-wrap px-6 py-4 gap-4 ">
              {prescribe.map(
                (item, index) =>
                  item.value && (
                    <div
                      className={`px-4 py-2 bg-violet-50 border border-violet-500 rounded-md shadow-xl 
                            item.title
                          `}
                      key={index}
                    >
                      <p className="font-semibold uppercase">{item.title}</p>
                      <p className="capitalize">{item.value}</p>
                    </div>
                  )
              )}
            </div>
          </div>

          {prescription?.exercises?.length > 0 && (
            <div>
              <div className="w-full border bg-violet-500 rounded-md text-white text-xl text-center py-2">
                <p className="font-semibold">Exercise Videos</p>
              </div>
              {prescription?.exercises.map((exercise, index) => (
                <div className="px-4 py-2 mt-4" key={index}>
                  <div className="flex justify-between">
                    <p className="font-medium text-xl capitalize">
                      {exercise.name}
                    </p>
                    <a
                      href={resolveVideoUrl(exercise.url)}
                      className="cursor-pointer text-blue-500 underline rounded-lg p-2 duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch Video
                    </a>
                  </div>

                  <div className="flex justify-around mt-2">
                    <p className="text-base font-semibold bg-pink-100 px-2 py-1 rounded-md">
                      Reps: {exercise.reps}
                    </p>
                    <p className="text-base font-semibold bg-green-100 px-2 py-1 rounded-md">
                      Sets: {exercise.sets}
                    </p>
                    <p className="text-base font-semibold bg-yellow-100 px-2 py-1 rounded-md">
                      Days: {exercise.noOfDays}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <div className="mt-4">
        <div className="w-full border bg-red-500 rounded-md text-white text-xl text-center py-2">
          <p className="font-semibold ">Attachments</p>
        </div>

        <div className="mt-4 w-11/12 mx-auto">
          <div className="flex flex-col space-y-2">
            {[1, 2, 3].map((num) => {
              const attachmentUrl = attachments[`attachmentUrl${num}`];
              const hasAttachment =
                attachmentUrl && attachmentUrl.trim() !== "";

              return (
                <div
                  key={num}
                  className={`flex items-center justify-between px-3 py-2 rounded-md transition ${
                    hasAttachment
                      ? "bg-violet-100 hover:bg-violet-200"
                      : "bg-gray-100 opacity-50"
                  }`}
                >
                  {hasAttachment ? (
                    <>
                      <a
                        href={attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline hover:text-blue-800 transition cursor-pointer flex items-center text-lg"
                      >
                        <Icon icon="mdi:link-variant" width="24" height="24" />{" "}
                        <span className="mx-4">Attachment {num}</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <span className="text-gray-400 flex items-center text-lg">
                        <Icon icon="mdi:link-variant" width="24" height="24" />{" "}
                        <span className="mx-4">Attachment {num} (Empty)</span>
                      </span>
                      <div className="w-[25px]"></div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientOverview;
