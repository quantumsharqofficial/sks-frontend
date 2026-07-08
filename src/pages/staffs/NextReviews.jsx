import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { Modal, TimePicker } from "antd";
import { Icon } from "@iconify/react";
import { toast } from "react-hot-toast";

const formatDate = (dateString) => {
  if (!dateString) return "Not Set";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

const NextReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [appointmentTime, setAppointmentTime] = useState(null);

  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pageSize = 8;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await Axios.get("/patient/revisits");
        setReviews(response.data.response?.reverse() || []);
        fetchPatientDetails(response.data.response[0]?.patientID);
      } catch (error) {
        console.error("Failed to fetch reviews", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const fetchPatientDetails = async (patientId) => {
    try {
      const response = await Axios.get(`/patient/get-patient-id/${patientId}`);
      console.log(response);
    } catch (error) {
      console.error("Failed to fetch patient details", error);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filtered = reviews?.filter((r) => {
    const matchesSearch =
      r.patientID?.toLowerCase().includes(search.toLowerCase()) ||
      r.name?.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    // Filter by selected date
    if (selectedDate) {
      const reviewDate = r.nextReview
        ? new Date(r.nextReview).toISOString().split("T")[0]
        : null;
      if (reviewDate !== selectedDate) return false;
    }

    return true;
  });

  // Calculate stats
  const stats = {
    total: reviews.length,
    today: reviews.filter((r) => {
      const reviewDate = r.nextReview ? new Date(r.nextReview) : null;
      if (!reviewDate) return false;
      reviewDate.setHours(0, 0, 0, 0);
      return reviewDate.getTime() === today.getTime();
    }).length,
    thisWeek: reviews.filter((r) => {
      const reviewDate = r.nextReview ? new Date(r.nextReview) : null;
      if (!reviewDate) return false;
      reviewDate.setHours(0, 0, 0, 0);
      const weekFromNow = new Date(today);
      weekFromNow.setDate(weekFromNow.getDate() + 7);
      return reviewDate >= today && reviewDate <= weekFromNow;
    }).length,
  };

  const totalPages = Math.ceil(filtered.length / pageSize);
  const currentData = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleScheduleClick = async (patient) => {
    try {
      setLoading(true);
      const response = await Axios.get(
        `/patient/get-patient-id/${patient.patientID}`
      );
      const patientDetails = response.data?.response;

      setSelectedPatient({
        ...patient,
        phone: patientDetails?.contactNo,
        age: patientDetails?.age,
      });

      showModal();
    } catch (error) {
      console.error("Failed to fetch patient details", error);
    } finally {
      setLoading(false);
    }
  };

  const getReviewStatus = (reviewDate) => {
    if (!reviewDate) return "none";
    const date = new Date(reviewDate);
    date.setHours(0, 0, 0, 0);

    if (date.getTime() === today.getTime()) return "today";
    if (date < today) return "overdue";

    const weekFromNow = new Date(today);
    weekFromNow.setDate(weekFromNow.getDate() + 7);
    if (date <= weekFromNow) return "soon";

    return "upcoming";
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    if (!appointmentTime) {
      toast.error("Please select an appointment time");
      return;
    }

    try {
      setLoading(true);

      const appointmentData = {
        customerName: selectedPatient?.name,
        phoneNumber: selectedPatient?.phone,
        businessName: "SKS HOSPITAL",
        appointmentDate: formatDate(selectedPatient?.nextReview),
        appointmentTime: appointmentTime,
      };

      // Replace with your actual API endpoint
      const response = await Axios.post(
        "/whatsapp/send-reminder",
        appointmentData
      );

      console.log("Appointment scheduled successfully:", response.data);

      // Show success message
      toast.success("Appointment scheduled successfully!");

      // Close modal and clear state
      setIsModalOpen(false);
      setSelectedPatient(null);
      setAppointmentTime(null);
    } catch (error) {
      console.error("Failed to schedule appointment:", error);
      toast.error("Failed to schedule appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Patient Reviews
          </h1>
          <p className="text-gray-600">
            Manage and track patient review appointments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Reviews</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.total}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Icon
                  icon="mdi:clipboard-text"
                  className="text-2xl text-blue-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Today Patients</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.today}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Icon
                  icon="mdi:calendar-today"
                  className="text-2xl text-green-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">This Week</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.thisWeek}
                </p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Icon
                  icon="mdi:calendar-week"
                  className="text-2xl text-yellow-600"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Icon
                  icon="mdi:magnify"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"
                />
                <input
                  type="text"
                  placeholder="Search by Patient ID or Name"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 items-center">
              <div className="relative">
                <Icon
                  icon="mdi:calendar"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl pointer-events-none"
                />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              {selectedDate && (
                <button
                  onClick={() => {
                    setSelectedDate("");
                    setCurrentPage(1);
                  }}
                  className="px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-all"
                  title="Clear date filter"
                >
                  <Icon icon="mdi:close" className="text-xl" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex flex-col justify-center items-center py-20 text-gray-500">
              <Icon icon="mdi:loading" className="animate-spin text-4xl mb-3" />
              <p className="text-lg">Loading reviews...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Icon
                icon="mdi:file-document-outline"
                className="text-6xl text-gray-300 mb-3"
              />
              <p className="text-gray-400 text-lg">No reviews found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Patient ID
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Date of Assessment
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Next Review
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentData.map((r, i) => {
                      const status = getReviewStatus(r.nextReview);
                      const statusConfig = {
                        today: {
                          bg: "bg-green-50",
                          text: "text-green-700",
                          badge: "bg-green-100 text-green-700",
                        },
                        overdue: {
                          bg: "bg-red-50",
                          text: "text-red-700",
                          badge: "bg-red-100 text-red-700",
                        },
                        soon: {
                          bg: "bg-yellow-50",
                          text: "text-yellow-700",
                          badge: "bg-yellow-100 text-yellow-700",
                        },
                        upcoming: {
                          bg: "bg-blue-50",
                          text: "text-blue-700",
                          badge: "bg-blue-100 text-blue-700",
                        },
                        none: {
                          bg: "",
                          text: "text-gray-700",
                          badge: "bg-gray-100 text-gray-700",
                        },
                      };

                      return (
                        <tr
                          key={r._id || i}
                          className={`hover:bg-gray-50 transition-colors ${statusConfig[status].bg}`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Icon
                                  icon="mdi:account"
                                  className="text-blue-600 text-xl"
                                />
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">
                                  {r.patientID}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="text-sm font-medium text-gray-900">
                              {r.name || "—"}
                            </p>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <p className="text-sm text-gray-600">
                              {r.assesmentDate
                                ? new Date(r.assesmentDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )
                                : "—"}
                            </p>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {r.nextReview ? (
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-sm font-medium ${statusConfig[status].text}`}
                                >
                                  {new Date(r.nextReview).toLocaleDateString(
                                    "en-US",
                                    {
                                      year: "numeric",
                                      month: "short",
                                      day: "numeric",
                                    }
                                  )}
                                </span>
                                {status === "today" && (
                                  <span
                                    className={`px-2 py-1 text-xs font-semibold rounded-full ${statusConfig[status].badge}`}
                                  >
                                    Today
                                  </span>
                                )}
                                {status === "overdue" && (
                                  <span
                                    className={`px-2 py-1 text-xs font-semibold rounded-full ${statusConfig[status].badge}`}
                                  >
                                    Overdue
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => handleScheduleClick(r)}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
                            >
                              <Icon
                                icon="mdi:calendar-clock"
                                className="text-lg"
                              />
                              Schedule
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${currentPage === 1
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${currentPage === totalPages
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing{" "}
                        <span className="font-medium">
                          {(currentPage - 1) * pageSize + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium">
                          {Math.min(currentPage * pageSize, filtered.length)}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium">{filtered.length}</span>{" "}
                        results
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`relative inline-flex items-center px-3 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${currentPage === 1
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-500 hover:bg-gray-50"
                            }`}
                        >
                          <Icon icon="mdi:chevron-left" className="text-xl" />
                        </button>
                        <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                          Page {currentPage} of {totalPages}
                        </span>
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className={`relative inline-flex items-center px-3 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${currentPage === totalPages
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-500 hover:bg-gray-50"
                            }`}
                        >
                          <Icon icon="mdi:chevron-right" className="text-xl" />
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Modal
        title="Schedule Appointment"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        {selectedPatient ? (
          <div className="space-y-4">
            <div>
              <p className="font-semibold">Name: {selectedPatient.name}</p>
              <p className="font-semibold">
                Phone: {selectedPatient.phone || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Next Review Date: </span>
                {selectedPatient.nextReview
                  ? formatDate(selectedPatient.nextReview)
                  : "—"}
              </p>
            </div>

            <div>
              <label className="block font-medium mb-1">Appointment Time</label>
              <TimePicker
                use12Hours
                format="h:mm A"
                minuteStep={15}
                onChange={(time, timeString) => setAppointmentTime(timeString)}
                className="w-full"
              />
            </div>
          </div>
        ) : (
          <p>Loading patient details...</p>
        )}
      </Modal>
    </div>
  );
};

export default NextReviews;
