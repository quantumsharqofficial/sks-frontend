import React, { useState, useEffect } from "react";
import { Empty, Modal, Select } from "antd";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Icon } from "@iconify/react";
import Axios from "../../utils/Axios";

const { Option } = Select;

const PhysioRecommendation = ({ role = "senior" }) => {
  const [seniorChat, setSeniorChat] = useState([]);
  const [juniorChat, setJuniorChat] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGender, setSelectedGender] = useState("all");
  const [loading, setLoading] = useState(false);

  const [visible, setVisible] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [particularReview, setParticularReview] = useState([]);

  const getAllReviews = async () => {
    try {
      setLoading(true);
      const response = await Axios.get("/review/get");
      const data = response.data.response;

      // Separate unique data (srNote is empty) and all data
      const uniqueData = data.filter((item) => item.srNote === "");
      const allData = data.filter((item) => item.srNote !== "");

      // Prioritize unique data first
      const prioritizedData = [...uniqueData, ...allData];

      if (role === "senior") {
        const seniorChat = prioritizedData.reduce((acc, current) => {
          const x = acc.find((item) => item.patientID === current.patientID);
          if (!x) {
            return acc.concat([current]);
          } else {
            return acc;
          }
        }, []);

        setSeniorChat(seniorChat);
        setFilteredReviews(seniorChat);
      } else {
        setJuniorChat(prioritizedData);
        setFilteredReviews(prioritizedData);
      }

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  // get particular reviews
  const fetchReviewData = async (patientID) => {
    try {
      const response = await Axios.get(`/review/patient/${patientID}`);
      setParticularReview(response.data.response);
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
  };

  const deleteReview = async (id, patientID) => {
    try {
      const response = await Axios.delete(`/review/delete/${id}/${patientID}`);

      if (response.data.status === 200) {
        toast.success(response.data.message);
        getAllReviews();
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error("Error deleting review");
      console.error("Error deleting review:", err);
    }
  };

  useEffect(() => {
    getAllReviews();
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      fetchReviewData(selectedPatient.patientID);
    }
  }, [selectedPatient]);

  // filter reviews based on roles
  useEffect(() => {
    const filterReviews = () => {
      let filtered = role === "senior" ? seniorChat : juniorChat;

      if (selectedGender !== "all") {
        filtered = filtered.filter(
          (review) => review.gender === selectedGender
        );
      }

      if (searchTerm) {
        filtered = filtered.filter(
          (review) =>
            (review.name
              ? review.name.toLowerCase().includes(searchTerm.toLowerCase())
              : false) ||
            (review.patientID
              ? review.patientID
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              : false)
        );
      }

      // Show data with empty srNote only for senior role
      if (role !== "senior") {
        filtered = filtered.filter((review) => review.srNote !== "");
      }

      setFilteredReviews(filtered);
    };

    filterReviews();
  }, [role, seniorChat, juniorChat, selectedGender, searchTerm]);

  // formated date
  const formatDate = (date) => {
    const [year, month, day] = date.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="p-2 sm:p-4 bg-gray-50 min-h-screen">
      {loading ? (
        <div className="flex justify-center items-center h-[80vh]">
          <p>Loading...</p>
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row mt-3 sm:mt-5 flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center">
            <div className="flex border items-center px-3 py-2 rounded-lg shadow-md bg-white flex-1 min-w-[250px] max-w-full sm:max-w-[300px]">
              <input
                type="text"
                placeholder="Search Patients"
                className="w-full border-none outline-none text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Icon
                icon="mdi:search"
                width="20"
                height="20"
                className="text-gray-500"
              />
            </div>

            <div className="shadow-md">
              <Select
                className="w-full sm:w-[180px]"
                value={selectedGender}
                onChange={(value) => setSelectedGender(value)}
                size="large"
              >
                <Option value="all">All Genders</Option>
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="Other">Other</Option>
              </Select>
            </div>
          </div>

          {filteredReviews.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4 mt-4 sm:mt-6">
              {filteredReviews.map((patient, index) => (
                <div
                  key={index}
                  className={`relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 bg-white ${
                    patient.srNote === ""
                      ? "border-l-4 border-red-500"
                      : "border-l-4 border-green-500"
                  }`}
                >
                  {/* Header Section */}
                  <div
                    className={`p-3 sm:p-4 ${
                      patient.srNote === ""
                        ? "bg-linear-to-r from-red-50 to-red-100"
                        : "bg-linear-to-r from-green-50 to-green-100"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full bg-gray-700 text-white mb-2">
                          {patient.patientID}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 capitalize truncate">
                          {patient.name || "User"}
                        </h3>
                      </div>

                      {/* Gender Icon */}
                      <div className="shrink-0">
                        {patient.gender === "male" ? (
                          <div className="bg-blue-500 p-2 rounded-full">
                            <Icon
                              icon="mdi:human-male"
                              width="24"
                              height="24"
                              className="text-white"
                            />
                          </div>
                        ) : (
                          <div className="bg-pink-500 p-2 rounded-full">
                            <Icon
                              icon="mdi:human-female"
                              width="24"
                              height="24"
                              className="text-white"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Body Section */}
                  <div className="p-3 sm:p-4">
                    {/* Review Type Badge */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold bg-blue-100 text-blue-700">
                        {patient.reviewType}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div className="mb-4">
                      {patient.srNote === "" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-700">
                          <Icon
                            icon="mdi:alert-circle"
                            width="14"
                            height="14"
                          />
                          Pending Review
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-700">
                          <Icon
                            icon="mdi:check-circle"
                            width="14"
                            height="14"
                          />
                          Reviewed
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Link
                        to={`/senior-physio/view-patients-review/${patient.MessageId}`}
                        className="flex-1 flex items-center justify-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-all duration-300 text-xs sm:text-sm font-medium"
                      >
                        <Icon icon="mdi:eye" width="16" height="16" />
                        <span>View</span>
                      </Link>

                      <button
                        className="flex items-center justify-center gap-1 bg-violet-500 text-white px-3 py-2 rounded-lg hover:bg-violet-600 transition-all duration-300 text-xs sm:text-sm font-medium"
                        onClick={() => {
                          setSelectedPatient(patient);
                          setVisible(true);
                        }}
                      >
                        <Icon icon="mdi:history" width="16" height="16" />
                        <span className="hidden sm:inline">History</span>
                      </button>

                      <button
                        onClick={() =>
                          deleteReview(patient.MessageId, patient.patientID)
                        }
                        className="flex items-center justify-center bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-all duration-300"
                      >
                        <Icon icon="mdi:delete" width="16" height="16" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center h-[60vh]">
              <Empty description="No reviews available" />
            </div>
          )}
        </>
      )}

      <Modal
        title={
          <div className="flex items-center gap-2">
            <Icon icon="mdi:history" width="24" height="24" />
            <span>Previous History</span>
          </div>
        }
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
        width={700}
        className="top-4"
      >
        {particularReview.length > 0 ? (
          <div className="max-h-[70vh] overflow-y-auto">
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Icon
                  icon="mdi:account-card"
                  width="20"
                  height="20"
                  className="text-gray-600"
                />
                <p className="text-base font-semibold text-gray-800">
                  <span className="text-gray-600">Patient ID:</span>{" "}
                  {particularReview[0].patientID}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Icon
                  icon="mdi:account"
                  width="20"
                  height="20"
                  className="text-gray-600"
                />
                <p className="text-base font-semibold text-gray-800 capitalize">
                  <span className="text-gray-600">Name:</span>{" "}
                  {particularReview[0].name || "User"}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {particularReview.map((item, i) => (
                <div
                  key={i}
                  className="border-l-4 border-blue-500 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Icon
                        icon="mdi:clipboard-text"
                        width="18"
                        height="18"
                        className="text-blue-600 mt-1"
                      />
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Review Type
                        </p>
                        <p className="text-sm font-medium text-gray-800 capitalize">
                          {item.reviewType}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Icon
                        icon="mdi:account-circle"
                        width="18"
                        height="18"
                        className="text-blue-600 mt-1"
                      />
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Message From
                        </p>
                        <p className="text-sm font-medium text-gray-800 capitalize">
                          {item.senderRole}
                        </p>
                      </div>
                    </div>

                    {item.senderRole === "trainer" && item.trNote && (
                      <div className="flex items-start gap-2">
                        <Icon
                          icon="mdi:note-text"
                          width="18"
                          height="18"
                          className="text-amber-600 mt-1"
                        />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold">
                            Trainer Note
                          </p>
                          <p className="text-sm text-gray-700">{item.trNote}</p>
                        </div>
                      </div>
                    )}

                    {item.senderRole === "junior" && item.jrNote && (
                      <div className="flex items-start gap-2">
                        <Icon
                          icon="mdi:note-text"
                          width="18"
                          height="18"
                          className="text-green-600 mt-1"
                        />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold">
                            Junior Note
                          </p>
                          <p className="text-sm text-gray-700">{item.jrNote}</p>
                        </div>
                      </div>
                    )}

                    {item.srNote && (
                      <div className="flex items-start gap-2">
                        <Icon
                          icon="mdi:doctor"
                          width="18"
                          height="18"
                          className="text-purple-600 mt-1"
                        />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-semibold">
                            Consultant Note
                          </p>
                          <p className="text-sm text-gray-700">{item.srNote}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
                      <Icon
                        icon="mdi:calendar"
                        width="16"
                        height="16"
                        className="text-gray-500"
                      />
                      <p className="text-xs text-gray-600 font-medium">
                        {formatDate(item.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-8">
            <Empty description="No history available" />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PhysioRecommendation;
