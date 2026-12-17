import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
// import { RiArrowRightSLine } from "react-icons/ri";
import { Link, useNavigate, useParams } from "react-router-dom";
import Axios from "../../utils/Axios.js";
import { resolveVideoUrl } from "../../utils/videoUrl.js";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import ParqForm from "../../components/forms/assessments/ParqForm.jsx";

const GradientBarChart = ({ trackerData }) => {
  // Transform Chart.js formatted data to Recharts format
  const formattedData =
    trackerData.labels?.map((date, index) => ({
      date,
      painScale: trackerData.datasets[0]?.data[index] || 0,
    })) || [];

  console.log("Formatted Data: ", formattedData);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={formattedData}
        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
      >
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="red" stopOpacity={0.9} />
            <stop offset="50%" stopColor="yellow" stopOpacity={0.9} />
            <stop offset="100%" stopColor="green" stopOpacity={0.9} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis
          dataKey="date"
          label={{ value: "Date", position: "insideBottom", offset: -5 }}
          tick={{ fontSize: 12 }}
        />

        <YAxis
          domain={[0, 10]}
          tickCount={6}
          label={{ value: "Pain Scale", angle: -90, position: "insideLeft" }}
        />

        <Tooltip
          formatter={(value) => [`Pain Scale: ${value}`, ""]}
          cursor={{ fill: "rgba(0,0,0,0.1)" }}
        />

        <Bar
          dataKey="painScale"
          fill="url(#barGradient)"
          stroke="black"
          strokeWidth={1}
          barSize={45} // Same as your desired bar thickness
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

const PatientDetails = () => {
  const { id: patientID } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [attachments, setAttachments] = useState([]);

  const [personalData, setPersonalData] = useState({});
  const [assesment, setAssessment] = useState("");
  const [generalAssesment, setGeneralAssesment] = useState("");
  const [kneeAssesment, setKneeAssessment] = useState("");
  const [balanceAssesment, setBalanceAssesment] = useState("");
  const [backAssesment, setBackAssesment] = useState("");
  const [shoulderAssesment, setshoulderAssesment] = useState("");
  const [fmsAssesment, setFmsAssesment] = useState("");
  const [parqAssesment, setParqAssesment] = useState("");
  const [prescriptionAssesment, setPrescriptionAssesment] = useState({});
  const [exercises, setExercises] = useState([]);
  const [trackerData, setTrackerData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [parqButtonView, setParqButtonView] = useState("hidden");

  useEffect(() => {
    if (!patientID) {
      setLoading(false);
      return;
    }

    setPersonalData({});
    setAssessment("");
    setGeneralAssesment("");
    setKneeAssessment("");
    setBalanceAssesment("");
    setBackAssesment("");
    setshoulderAssesment("");
    setFmsAssesment("");
    setParqAssesment("");
    setPrescriptionAssesment({});
    setExercises([]);
    setTrackerData([]);

    const fetchData = async () => {
      setLoading(true);

      try {
        try {
          const trackerResponse = await Axios.get(
            `/patient/getTreatmentTracker/${patientID}`
          );
          const sortedTrackerData =
            trackerResponse?.data?.response?.treatmentData?.sort(
              (a, b) => new Date(a.date) - new Date(b.date)
            ) || [];
          setTrackerData(sortedTrackerData);
        } catch (err) {
          console.error("Error fetching treatment tracker data:", err);
        }

        try {
          const personalResponse = await Axios.get(
            `/patient/get-patient-id/${patientID}`
          );
          setPersonalData(personalResponse?.data?.response || {});
        } catch (err) {
          console.error("Error fetching personal data:", err);
        }

        try {
          const balanceResponse = await Axios.get(
            `/balance/patient/${patientID}`
          );
          setBalanceAssesment(balanceResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching balance assessment:", err);
        }

        try {
          const assessmentResponse = await Axios.get(
            `/assesment/get/${patientID}`
          );
          setAssessment(assessmentResponse?.data?.response || "");
        } catch (err) {
          console.error("Error fetching assessment data:", err);
        }

        try {
          const generalResponse = await Axios.get(
            `/general/patient/${patientID}`
          );
          setGeneralAssesment(generalResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching General assessment data:", err);
        }

        try {
          const backResponse = await Axios.get(`/back/patient/${patientID}`);
          setBackAssesment(backResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching back assessment data:", err);
        }

        try {
          const shoulderResponse = await Axios.get(
            `/shoulder-assesment/patient/${patientID}`
          );
          setshoulderAssesment(shoulderResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching shoulder assessment data:", err);
        }

        try {
          const fmsResponse = await Axios.get(`/fms/patient/${patientID}`);
          setFmsAssesment(fmsResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching FMS assessment data:", err);
        }

        try {
          const parqResponse = await Axios.get(
            `/parq-assesment/patient/${patientID}`
          );
          setParqAssesment(parqResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching PARQ assessment data:", err);
        }

        try {
          const prescribeResponse = await Axios.get(
            `/prescribe/patient/${patientID}`
          );
          const latestPrescription =
            prescribeResponse?.data?.response?.[0] || {};
          setPrescriptionAssesment(latestPrescription);
          setExercises(latestPrescription?.exercises || []);
        } catch (err) {
          console.error("Error fetching prescribed assessment data:", err);
        }

        try {
          const kneeResponse = await Axios.get(`/knee/patient/${patientID}`);
          setKneeAssessment(kneeResponse?.data?.response?.[0] || "");
        } catch (err) {
          console.error("Error fetching knee assessment data:", err);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [patientID]);
  const orderedAssesment = [
    { key: "assessmentDate", label: "Assessment" },
    { key: "mainComplaint", label: "Complaint" },
    { key: "injury", label: "Injury" },
    { key: "injuryDate", label: "Injury Date" },
    { key: "surgeryDate", label: "Surgery Date" },
    { key: "injuryDescription", label: "Injury Desc" },
    { key: "therapy", label: "Therapy" },
    { key: "therapyDate", label: "Therapy Date" },
    { key: "presentCondition", label: "Current Condition" },
    { key: "currentSymptoms", label: "Symptoms" },
    { key: "painScale", label: "Pain Rating" },
    { key: "surgicalHistory", label: "Surgical History" },
    { key: "doctorReferral", label: "Referral Doc" },
    { key: "conditionBetter", label: "Conditions that make better" },
    { key: "conditionWorse", label: "Conditions that make worse" },
    { key: "prevMedicalIntervention", label: "Past Medical Intervention" },
    { key: "medicalInformation", label: "Medical Info" },
    { key: "additionalInfo", label: "Any Other Info" },
    { key: "allergies", label: "Allergies" },
    { key: "earlierMedication", label: "Medications" },
    { key: "endGoal", label: "Goals" },
  ];

  const formatDate = (date) => {
    if (!date || date === "N/A") {
      return "";
    }

    const d = new Date(date);
    if (isNaN(d.getTime())) {
      return "";
    }

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const data = [
    {
      title: "Assessment Date",
      value: formatDate(prescriptionAssesment?.assesmentDate),
    },
    { title: "Diagnosis", value: prescriptionAssesment?.diagonsis },
    {
      title: "Contraindication",
      value: prescriptionAssesment?.contraindication,
    },
    { title: "No Of Days", value: prescriptionAssesment?.noOfDays },
    { title: "Home Advice", value: prescriptionAssesment?.homeAdvice },
    { title: "Next Review", value: prescriptionAssesment?.nextReview },
    { title: "Reason For Visit", value: prescriptionAssesment?.reasonForVisit },
    { title: "Follow Up", value: prescriptionAssesment?.followUp },
    { title: "Treatment Plan", value: prescriptionAssesment?.treatmentPlan },
    {
      title: "Exercise Prescription",
      value: prescriptionAssesment?.exercisePrescription,
    },
  ];

  const renderValue = (value) => {
    if (Array.isArray(value)) {
      return (
        <ul className="list-disc list-inside">
          {value.map((item, index) => (
            <li key={index}>{item.name}</li>
          ))}
        </ul>
      );
    }
    return typeof value === "object" && value !== null
      ? JSON.stringify(value)
      : value;
  };

  const formatKey = (key) => {
    // Convert camelCase or similar keys into "Title Case" with spaces
    return key
      .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert a space before capital letters
      .replace(/_/g, " ") // Replace underscores with spaces if needed
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize the first letter of each word
  };

  // Tab view
  const [activeTab, setActiveTab] = useState("PARQ");

  const handleTabClick = (name) => {
    setActiveTab(name);
  };

  const createGradient = (ctx, chartArea) => {
    if (!chartArea) return;
    const { top, bottom } = chartArea;

    // Create a linear linear
    const linear = ctx.createLinearGradient(0, top, 0, bottom);

    // Add color stops for the linear
    linear.addColorStop(0, "red"); // Top color
    linear.addColorStop(0.5, "yellow"); // Middle color
    linear.addColorStop(1, "green"); // Bottom color

    return linear;
  };

  const chartData = {
    labels: trackerData.map((entry) => entry.date),
    datasets: [
      {
        label: "Pain Scale",
        data: trackerData.map((entry) => entry.painScale),
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          return createGradient(ctx, chartArea);
        },
        borderColor: "black",
        borderWidth: 1,
        barThickness: 45, // Adjust the thickness to make the bars thinner
        barPercentage: 4, // Reduce width relative to category width to minimize gaps
        categoryPercentage: 56, // Further reduce space around the bars
      },
    ],
  };

  const getBackgroundColor = (title) => {
    return title === "Next Review"
      ? "bg-yellow-100 border border-yellow-500"
      : "bg-gray-100";
  };

  useEffect(() => {
    if (user?.role === "receptionist") {
      setParqButtonView("hidden");
    } else {
      setParqButtonView("block");
    }

    // console.log(personalData);
  }, [user?.role, personalData]);

  const getAttachments = async () => {
    try {
      const response = await Axios.get(
        "/assessment-attachment/get/" + patientID
      );
      setAttachments(response.data);
    } catch (error) {
      console.log(error);
    }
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
          <div>
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-500 text-white px-2 py-2 rounded-md"
            >
              Back
            </button>
            <nav className="flex my-3">
              <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                <li className="inline-flex items-center font-medium text-teal-700">
                  Patient
                </li>
                <li>
                  <div className="flex items-center font-medium text-[#878e8e]">
                    {/* <RiArrowRightSLine className="text-2xl text-teal-700" /> */}
                    Assessment
                  </div>
                </li>
              </ol>
            </nav>
          </div>

          <div className="flex flex-col md:flex-col max-sm:flex-wrap gap-4 lg:flex-row">
            <div className="w-full">
              <div>
                <h1 className="my-4 text-center text-3xl font-semibold">
                  Personal Information
                </h1>
                <div className="w-full overflow-x-scroll hidden-scrollbar border-2 border-sky-500 p-4 bg-pink-100 rounded-3xl">
                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                      <h3 className="text-base font-semibold">Patient ID</h3>
                      <p className="text-base capitalize">
                        {personalData.patientID}
                      </p>
                    </div>

                    <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                      <h3 className="text-base font-semibold">Name</h3>
                      <p className="text-base capitalize">
                        {personalData.name}
                      </p>
                    </div>

                    {personalData.contactNo && (
                      <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                        <h3 className="text-base font-semibold">Mobile No</h3>
                        <p className="text-base">{personalData.contactNo}</p>
                      </div>
                    )}

                    {personalData.age !== 0 && (
                      <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                        <h3 className="text-base font-semibold">Age</h3>
                        <p className="text-base">{personalData.age}</p>
                      </div>
                    )}

                    {personalData.occupation && (
                      <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                        <h3 className="text-base font-semibold">Occupation</h3>
                        <p className="text-base capitalize">
                          {personalData.occupation}
                        </p>
                      </div>
                    )}

                    {personalData.address && (
                      <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                        <h3 className="text-base font-semibold">Address</h3>
                        <p className="text-base capitalize">
                          {personalData.address}
                        </p>
                      </div>
                    )}

                    {personalData.gender && (
                      <div className="bg-linear-to-tr from-pink-200 via-pink-200 to-purple-200 border border-pink-600 px-5 py-2 rounded-full text-center shadow-lg  w-fit my-auto">
                        <h3 className="text-base font-semibold">Gender</h3>
                        <p className="text-base capitalize">
                          {personalData.gender}
                        </p>
                      </div>
                    )}

                    {formatDate(assesment.assessmentDate) && (
                      <div className="bg-linear-to-tl from-fuchsia-600 to-fuchsia-300 border border-pink-700  px-5 py-2 rounded-full text-center shadow-xl  w-fit my-auto">
                        <h3 className="text-base font-semibold">Last Visit</h3>
                        <p className="bg-redxl100 p-2 rounded-md ">
                          {formatDate(assesment.assessmentDate)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-center my-4 gap-4">
                  {user?.role === "receptionist" && (
                    <Link
                      className="bg-green-500 px-2 py-1 rounded-md text-white"
                      to={`/view-patients/basic-assessment/${patientID}`}
                    >
                      Basic Assessment
                    </Link>
                  )}
                  {user?.role !== "receptionist" && (
                    <>
                      <Link
                        className="bg-red-500 px-2 py-1 rounded-md text-white"
                        to={`/view-patients/all-assessments/${patientID}`}
                      >
                        Add Assessment
                      </Link>
                      <Link
                        className="bg-blue-500 px-2 py-1 rounded-md text-white"
                        to={`/view-patients/basic-parq/${patientID}`}
                      >
                        Add Basic & PARQ+
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <h1 className="my-6 text-center text-3xl font-semibold">
            Assessment Details
          </h1>
          <div className="flex w-full flex-col lg:flex-row ">
            <div className="">
              {/* basic assessment */}
              {assesment && (
                <div className="overflow-x-auto mt-4 w-fit max-md:w-full">
                  <table>
                    <thead>
                      <tr>
                        <th
                          className="text-center px-3 py-3 bg-violet-600 shadow-md rounded-xl text-white text-lg font-semibold border-b border-b-gray-500"
                          colSpan={2}
                        >
                          Basic Assessment
                        </th>
                      </tr>
                    </thead>
                    <tbody className="">
                      {orderedAssesment.map(
                        ({ key, label }, index) =>
                          assesment[key] && (
                            <tr
                              key={index}
                              className={`bg-white border-b border-gray-200 ${
                                Array.isArray(assesment[key])
                                  ? assesment[key].length === 0
                                    ? "hidden"
                                    : ""
                                  : assesment[key] === ""
                                  ? "hidden"
                                  : ""
                              }`}
                            >
                              <td className="p-2 border-r border-gray-200 text-lg font-semibold shadow-md rounded-xl w-fit">
                                {label}
                              </td>
                              <td className="px-4 py-3 text-lg text-black shadow-md rounded-xl truncate max-w-xs">
                                <div className="whitespace-normal wrap-break-word">
                                  {Array.isArray(assesment[key])
                                    ? assesment[key]
                                        .map((item) => item.name)
                                        .join(", ")
                                    : assesment[key]}
                                </div>
                              </td>
                            </tr>
                          )
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="mx-auto p-4 w-full">
              <ul className="flex flex-wrap justify-center text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                {[
                  "PARQ",
                  "General",
                  "Balance",
                  "Knee",
                  "Back",
                  "Shoulder",
                  "FMS",
                ].map((tabIndex) => (
                  <li key={tabIndex} className="mx-2">
                    <button
                      onClick={() => handleTabClick(tabIndex)}
                      className={`inline-block px-4 py-2 rounded-lg transition ${
                        activeTab === tabIndex
                          ? "text-white bg-blue-600 shadow-lg"
                          : "text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-white"
                      }`}
                    >
                      {tabIndex}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="card w-full max-w-4xl mx-auto mt-8 p-6 bg-white shadow-lg rounded-lg">
                {/* General assessment */}
                {activeTab === "General" && generalAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {Object.entries(generalAssesment)
                      .filter(([key, value]) => {
                        // Exclude "ItemId", "_id", and handle empty arrays
                        if (
                          key === "ItemId" ||
                          key === "_id" ||
                          (Array.isArray(value) && value.length === 0)
                        )
                          return false;

                        // Check if rendered value is not empty or non-renderable
                        const rendered = renderValue(value);
                        return (
                          rendered &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500 rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {Array.isArray(value)
                              ? value.join(", ")
                              : renderValue(value)}
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {/* Balance assessment */}
                {activeTab === "Balance" && balanceAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-5">
                    {Object.entries(balanceAssesment)
                      .filter(([key, value]) => {
                        // Exclude the "ItemId", "_id" keys and any entries where renderValue returns null or an empty string
                        if (
                          key === "ItemId" ||
                          key === "_id" ||
                          (Array.isArray(value) && value.length === 0)
                        )
                          return false;

                        const rendered = renderValue(value);
                        return (
                          rendered !== null &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500  rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {renderValue(value)}
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {/* Knee assessment */}
                {activeTab === "Knee" && kneeAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {Object.entries(kneeAssesment)
                      .filter(([key, value]) => {
                        // Exclude the "ItemId", "_id" keys and check if the value is either a non-empty array or passes the renderValue check
                        if (
                          key === "ItemId" ||
                          key === "_id" ||
                          (Array.isArray(value) && value.length === 0)
                        )
                          return false;

                        // For non-array values, check rendered output
                        const rendered = renderValue(value);
                        return (
                          rendered !== null &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500 rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {
                              Array.isArray(value)
                                ? value.join(", ") // Join array values into a string for display
                                : renderValue(value) // For non-array values, render normally
                            }
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {/* Back assessment */}
                {activeTab === "Back" && backAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {Object.entries(backAssesment)
                      .filter(([key, value]) => {
                        // Exclude the "ItemId", "_id" keys and check if the value is either a non-empty array or passes the renderValue check
                        if (
                          key === "ItemId" ||
                          key === "_id" ||
                          (Array.isArray(value) && value.length === 0)
                        )
                          return false;

                        // For non-array values, check rendered output
                        const rendered = renderValue(value);
                        return (
                          rendered !== null &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500 rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {
                              Array.isArray(value)
                                ? value.join(", ") // Join array values into a string for display
                                : renderValue(value) // For non-array values, render normally
                            }
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {/* Shoulder assessment */}
                {activeTab === "Shoulder" && shoulderAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {Object.entries(shoulderAssesment)
                      .filter(([key, value]) => {
                        // Exclude the "ItemId", "_id" keys and check if the value is either a non-empty array or passes the renderValue check
                        if (
                          key === "ItemId" ||
                          key === "_id" ||
                          (Array.isArray(value) && value.length === 0)
                        )
                          return false;

                        // For non-array values, check rendered output
                        const rendered = renderValue(value);
                        return (
                          rendered !== null &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500 rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {
                              Array.isArray(value)
                                ? value.join(", ") // Join array values into a string for display
                                : renderValue(value) // For non-array values, render normally
                            }
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {/* FMS assessment */}
                {activeTab === "FMS" && fmsAssesment && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {Object.entries(fmsAssesment)
                      .filter(([key, value]) => {
                        // Exclude the "ItemId", "_id" keys and any entries where renderValue returns null or an empty string
                        if (key === "ItemId" || key === "_id") return false;
                        const rendered = renderValue(value);
                        return (
                          rendered !== null &&
                          rendered !== "" &&
                          rendered !== false &&
                          rendered !== 0
                        );
                      })
                      .map(([key, value], index) => (
                        <div
                          key={index}
                          className="bg-white border border-pink-500 rounded-lg shadow-xl p-4"
                        >
                          <h3 className="text-base font-semibold uppercase mb-2">
                            {formatKey(key)}
                          </h3>
                          <p className="text-lg font-medium text-gray-900">
                            {renderValue(value)}
                          </p>
                        </div>
                      ))}
                  </div>
                )}

                {activeTab === "PARQ" && parqAssesment && (
                  <div className=" mt-4">
                    <ParqForm />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Prescriptions */}
          <div className="flex flex-col bg-white mt-4 p-4 rounded-xl shadow-xl">
            <div className="w-full border bg-pink-500 rounded-md text-white text-xl text-center py-2">
              <p className="font-semibold ">Prescriptions</p>
            </div>
            {data?.length > 0 && (
              <div className="flex justify-between flex-wrap px-6 py-4 gap-4 ">
                {data.map(
                  (item, index) =>
                    item.value && (
                      <div
                        className={`px-4 py-2 border rounded shadow-xl ${getBackgroundColor(
                          item.title
                        )}`}
                        key={index}
                      >
                        <p className="font-semibold uppercase">{item.title}</p>
                        <p>{item.value}</p>
                      </div>
                    )
                )}
              </div>
            )}
          </div>

          {/* Exercise Prescribed */}
          <div className="flex flex-col bg-white mt-4 p-4 rounded-xl shadow-xl">
            <div className="w-full border bg-yellow-500 text-xl text-white rounded-md text-center py-2">
              <p className="font-semibold ">Exercise Prescribed</p>
            </div>

            {exercises?.length > 0 ? (
              exercises.map((exercise, index) => (
                <div className="px-4 py-2 mt-4" key={index}>
                  <div className="flex justify-between">
                    <p className="font-medium text-2xl capitalize">
                      {exercise.name}
                    </p>
                    <a
                      href={resolveVideoUrl(exercise.url)}
                      className="bg-sky-500 cursor-pointer text-white rounded-lg p-2 hover:bg-sky-600 duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch Video
                    </a>
                  </div>

                  <div className="flex justify-around mt-2">
                    <p className="text-lg font-semibold bg-pink-100 px-2 py-1 rounded-md">
                      Reps: {exercise.reps}
                    </p>
                    <p className="text-lg font-semibold bg-green-100 px-2 py-1 rounded-md">
                      Sets: {exercise.sets}
                    </p>
                    <p className="text-lg font-semibold bg-yellow-100 px-2 py-1 rounded-md">
                      Days: {exercise.noOfDays}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p> </p>
            )}
          </div>

          {/* Treatment Tracker */}
          <div className="flex flex-col bg-white mt-4 p-4 rounded-xl shadow-xl">
            <div className="w-full border bg-slate-800 text-white text-xl rounded-md text-center py-2">
              <p className="font-semibold">Treatment Tracker</p>
            </div>

            {trackerData?.length > 0 && (
              <div className="overflow-x-auto mt-5">
                <table className="max-sm:min-w-full w-5/6 mx-auto table-auto bg-white shadow-md rounded-lg border-collapse">
                  <thead>
                    <tr className="bg-slate-300 text-black">
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Date
                      </th>
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Pain
                      </th>
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Diagnosis
                      </th>
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Prescription
                      </th>
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Modalities 
                      </th>
                      <th className="px-4 py-2 text-left text-lg font-semibold">
                        Comments
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {trackerData?.map((treatment, index) => (
                      <tr key={index} className="border-b border-gray-300 ">
                        <td className="tracking-wider px-4 py-2 text-lg font-medium whitespace-nowrap">
                          {formatDate(treatment.date)}
                        </td>
                        <td className="px-4 py-2 text-lg font-medium">
                          {treatment.painScale}
                        </td>
                        <td className="px-4 py-2 text-lg font-medium">
                          {treatment.diagnosis}
                        </td>
                        <td className="px-4 py-2 text-lg font-medium">
                          {treatment.prescription}
                        </td>
                        <td className="px-4 py-2 text-lg font-medium">
                          {treatment.modalities}
                        </td>
                        <td className="px-4 py-2 text-lg font-medium">
                          {treatment.comments}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {trackerData.length > 0 && (
                  <div className="w-full my-6 flex items-center justify-center">
                    <div className="w-full h-96 rounded-2xl bg-white shadow-lg">
                      <GradientBarChart trackerData={chartData} />;
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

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
                            <Icon
                              icon="solar:link-square-line-duotone"
                              width="24"
                              height="24"
                            />
                            <span className="mx-4">Attachment {num}</span>
                          </a>
                        </>
                      ) : (
                        <>
                          <span className="text-gray-400 flex items-center text-lg">
                            <Icon
                              icon="solar:link-square-line-duotone"
                              width="24"
                              height="24"
                            />
                            <span className="mx-4">
                              Attachment {num} (Empty)
                            </span>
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
        </>
      )}
    </div>
  );
};

export default PatientDetails;
