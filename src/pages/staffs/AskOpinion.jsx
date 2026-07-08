import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { toast } from "react-hot-toast";
import { Icon } from "@iconify/react";

const AskOpinion = ({ role = "junior" }) => {
  const [patientData, setPatientData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState(null);
  const [patientType, setPatientType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [note, setNote] = useState("");
  const [reviewType, setReviewType] = useState("");

  // Fetch patient data
  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        setLoading(true);
        const response = await Axios.get("/patient/get-patient");
        setPatientData(response.data.response);
      } catch (error) {
        console.error("Error fetching patient data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
  }, []);

  const filteredPatients = patientData.filter((patient) => {
    const patientName = patient.name || "";
    const patientID = patient.patientID || "";
    const patientGender = patient.gender || "";
    const patientTypeFilter = patient.type || "";
    const patientMobile = patient.contactNo || "";

    const matchesSearch =
      patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patientID.toString().includes(searchQuery) ||
      patientMobile.toString().includes(searchQuery);

    const matchesGender =
      genderFilter === null ||
      patientGender.toLowerCase() === genderFilter.toLowerCase();

    const matchesType =
      patientType === null ||
      patientTypeFilter.toLowerCase() === patientType.toLowerCase();

    return matchesSearch && matchesGender && matchesType;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Axios.post("/review/new", {
        patientID: selectedPatient.patientID,
        name: selectedPatient.name,
        gender: selectedPatient.gender,
        reviewType,
        receiverRole: "senior",
        ...(role === "junior" ? { jrNote: note } : { trNote: note }),
        senderRole: role,
      });
      toast.success("Chat added successfully!");
      setDialogVisible(false);
      setNote("");
      setReviewType("");
      setSelectedPatient(null);
    } catch (error) {
      console.error("Error sending review:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="p-4">
      {loading ? (
        <div className="flex justify-center items-center h-[80vh]">
          <p>Loading...</p>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex border w-[290px] items-center p-2 justify-between rounded-lg shadow bg-white">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full border-none outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Icon
                  icon="mdi:search"
                  width="24"
                  height="24"
                  className="text-xl text-black"
                />
              </div>

              <select
                value={genderFilter || ""}
                onChange={(e) =>
                  setGenderFilter(e.target.value === "" ? null : e.target.value)
                }
                className="rounded-xl border bg-white outline-none focus:border-[#19A0AD] h-12 px-3 py-1 shadow"
              >
                <option value="">Filter by Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <select
                value={patientType || ""}
                onChange={(e) =>
                  setPatientType(e.target.value === "" ? null : e.target.value)
                }
                className="rounded-xl border bg-white outline-none focus:border-[#19A0AD] h-12 px-3 py-1 shadow"
              >
                <option value="">Patients</option>
                <option value="general">General</option>
                <option value="rehab">Rehab</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto bg-white rounded-lg shadow-lg max-h-[700px]">
            <table className="min-w-full border border-gray-200 text-center ">
              <thead className="bg-indigo-900 text-white text-lg sticky top-0">
                <tr>
                  <th className="p-3">Patient ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Gender</th>
                  <th className="p-3">Mobile</th>
                  <th className="p-3">Patient Type</th>
                  <th className="p-3">Quick Chat</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-6 text-gray-500">
                      No patients found
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((p) => (
                    <tr
                      key={p.patientID}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="p-3">{p.patientID}</td>
                      <td className="p-3 capitalize">{p.name}</td>
                      <td className="p-3 capitalize">{p.gender}</td>
                      <td className="p-3">{p.contactNo}</td>
                      <td className="p-3 capitalize">{p.type}</td>
                      <td className="p-3">
                        <button
                          className="bg-amber-500 hover:bg-amber-600 px-6 py-2 rounded-lg text-white"
                          onClick={() => {
                            setSelectedPatient(p);
                            setDialogVisible(true);
                          }}
                        >
                          Open
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Dialog */}
          {dialogVisible && selectedPatient && (
            <div className="fixed inset-0 bg-black/40 flex items-start justify-center z-50 overflow-auto">
              <div className="bg-white rounded-xl shadow-lg mt-10 w-[90vw] max-w-[600px] relative p-4">
                <button
                  onClick={() => setDialogVisible(false)}
                  className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl"
                >
                  ×
                </button>

                <h2 className="text-2xl font-semibold text-center text-sky-700 mb-4">
                  Message
                </h2>

                <div
                  className={`${
                    selectedPatient.gender === "male"
                      ? "bg-blue-100"
                      : "bg-pink-100"
                  } rounded-md p-3 mb-4`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="border border-pink-600 bg-linear-to-tr from-pink-200 to-purple-200 p-3 rounded-lg text-center">
                      <h1 className="font-semibold text-black">Patient ID</h1>
                      <p>{selectedPatient.patientID}</p>
                    </div>
                    <div className="border border-pink-600 bg-linear-to-tr from-pink-200 to-purple-200 p-3 rounded-lg text-center">
                      <h1 className="font-semibold text-black">Patient Name</h1>
                      <p className="capitalize">{selectedPatient.name}</p>
                    </div>
                    <div className="border border-pink-600 bg-linear-to-tr from-pink-200 to-purple-200 p-3 rounded-lg text-center">
                      <h1 className="font-semibold text-black">Type</h1>
                      <p>{selectedPatient.type}</p>
                    </div>
                    <div className="border border-pink-600 bg-linear-to-tr from-pink-200 to-purple-200 p-3 rounded-lg text-center">
                      <h1 className="font-semibold text-black">Gender</h1>
                      <p className="capitalize">{selectedPatient.gender}</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block font-medium text-gray-700 mb-1">
                      Note
                    </label>
                    <textarea
                      placeholder="Enter note"
                      value={note}
                      required
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full border rounded-md p-2 focus:ring focus:ring-blue-200 text-lg resize-none"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block font-medium text-gray-700 mb-1">
                      Review Type
                    </label>
                    <select
                      value={reviewType}
                      onChange={(e) => setReviewType(e.target.value)}
                      required
                      className="w-full border rounded-md p-2 focus:ring focus:ring-blue-200 text-lg"
                    >
                      <option value="">Select</option>
                      <option value="general">General</option>
                      <option value="emergency">Emergency</option>
                      <option value="followup">Follow-up</option>
                      <option value="periodical">Periodical</option>
                      <option value="review result">Review Result</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="block mx-auto px-6 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AskOpinion;
