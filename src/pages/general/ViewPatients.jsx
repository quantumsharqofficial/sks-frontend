import React, { useEffect, useState } from "react";
import { Modal, Select, Tag } from "antd";
import { Icon } from "@iconify/react";
import Axios from "../../utils/Axios";
import { Link, useNavigate } from "react-router-dom";
import PatientForm from "../../components/forms/PatientForm";
import Summery from "../../components/Summery";
import toast from "react-hot-toast";
const { Option } = Select;

const ViewPatients = () => {
  const role = JSON?.parse(sessionStorage?.getItem("user"))?.role;

  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [genderFilter, setGenderFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [isDischargeModalOpen, setIsDischargeModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState({});
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const pageSize = 10;

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const response = await Axios.get("/patient/get-patient");
      setPatients(response.data.response?.reverse() || []);
      setFilteredPatients(response.data.response || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    let filtered = patients;

    if (searchText) {
      filtered = filtered.filter(
        (patient) =>
          patient.patientID?.toLowerCase().includes(searchText.toLowerCase()) ||
          patient.name?.toLowerCase().includes(searchText.toLowerCase()) ||
          patient.contactNo?.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (genderFilter !== "all") {
      filtered = filtered.filter(
        (patient) =>
          patient.gender?.toLowerCase() === genderFilter.toLowerCase()
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((patient) => patient.type === typeFilter);
    }

    setFilteredPatients(filtered);
    setCurrentPage(1);
  }, [searchText, genderFilter, typeFilter, patients]);

  const totalPages = Math.ceil(filteredPatients.length / pageSize);
  const currentData = filteredPatients.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setSelectedPatient({});

    setIsModalOpen(false);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleDeletePatient = async () => {
    try {
      const response = await Axios.delete(
        `/patient/delete-patient/${selectedPatient?.patientID}`
      );

      // Execute all delete requests concurrently

      // Refresh the patient data

      // Show success message
      toast.success("Patients deleted successfully");
    } catch (error) {
      console.error("Error deleting patients:", error);
      toast.error("Failed to delete patients");
    } finally {
      // Clear the selected patients list
      fetchPatients();
      setDeleteModalOpen(false);
    }
  };
  return (
    <div className="w-full bg-gray-50 min-h-screen p-6">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            View Patients
          </h1>
          <p className="text-gray-600">Manage patient records and treatments</p>
        </div>

        {/* Stats Cards */}
        {role === "receptionist" ? null : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-500 ">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {patients.length}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Icon
                    icon="mdi:account-multiple"
                    className="text-2xl text-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Male Patients</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {
                      patients.filter((p) => p.gender?.toLowerCase() === "male")
                        .length
                    }
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Icon
                    icon="mdi:human-male"
                    className="text-2xl text-green-600"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-pink-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Female Patients</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {
                      patients.filter(
                        (p) => p.gender?.toLowerCase() === "female"
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-pink-100 p-3 rounded-lg">
                  <Icon
                    icon="mdi:human-female"
                    className="text-2xl text-pink-600"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Rehab Patients</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {patients.filter((p) => p.type === "Rehab").length}
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Icon
                    icon="mdi:hospital-box"
                    className="text-2xl text-orange-600"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Icon
                icon="mdi:magnify"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"
              />
              <input
                type="text"
                placeholder="Search by Patient ID, Name, or Mobile"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none"
              />
            </div>
            <Select
              size="large"
              value={genderFilter}
              onChange={setGenderFilter}
              className="w-full"
            >
              <Option value="all">All Genders</Option>
              <Option value="male">Male</Option>
              <Option value="female">Female</Option>
            </Select>
            <Select
              size="large"
              value={typeFilter}
              onChange={setTypeFilter}
              className="w-full"
            >
              <Option value="all">All Types</Option>
              <Option value="Rehab">Rehab</Option>
              <Option value="General">General</Option>
            </Select>
            {role === "receptionist" ? (
              <div>
                <button
                  onClick={showModal}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Add Patient
                </button>
              </div>
            ) : null}
          </div>
        </div>
        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex flex-col justify-center items-center py-20 text-gray-500">
              <Icon icon="mdi:loading" className="animate-spin text-4xl mb-3" />
              <p className="text-lg">Loading patients...</p>
            </div>
          ) : filteredPatients.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Icon
                icon="mdi:account-multiple-outline"
                className="text-6xl text-gray-300 mb-3"
              />
              <p className="text-gray-400 text-lg">No patients found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-indigo-800 ">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Patient ID
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Gender
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Mobile
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Patient Type
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentData.map((patient, index) => (
                      <tr
                        key={patient._id || index}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Icon
                                icon="mdi:account"
                                className="text-blue-600 text-xl"
                              />
                            </div>
                            <span className="ml-3 text-sm font-medium text-gray-900">
                              {patient.patientID}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="capitalize text-sm font-medium text-gray-900">
                            {patient.name}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap capitalize">
                          <Tag
                            color={
                              patient.gender?.toLowerCase() === "male"
                                ? "blue"
                                : "pink"
                            }
                          >
                            {patient.gender || "N/A"}
                          </Tag>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-700">
                            {patient.contactNo || "—"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Tag
                            color={
                              patient.type === "Rehab" ? "green" : "orange"
                            }
                          >
                            {patient.type || "N/A"}
                          </Tag>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <Link
                              to={`/view-patients/${patient.patientID}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors"
                            >
                              <Icon
                                icon="mdi:clipboard-text"
                                className="text-sm"
                              />
                              View / Assessment
                            </Link>
                            {role === "consultant-physio" ||
                            role === "junior-physio" ? (
                              <>
                                <button
                                  onClick={() => {
                                    navigate(
                                      `/treatment-tracker/${patient.patientID}`
                                    );
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg transition-colors"
                                >
                                  <Icon
                                    icon="mdi:medical-bag"
                                    className="text-sm"
                                  />
                                  Treatment
                                </button>
                                {role === "consultant-physio" ? (
                                  <button
                                    onClick={() => {
                                      navigate(
                                        `/exercise/${patient.patientID}`
                                      );
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium rounded-lg transition-colors"
                                  >
                                    <Icon
                                      icon="mdi:dumbbell"
                                      className="text-sm"
                                    />
                                    Exercise
                                  </button>
                                ) : null}
                                <button
                                  onClick={() => {
                                    setSelectedPatient(patient);
                                    navigate(
                                      `/attachment/${patient.patientID}`
                                    );
                                  }}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium rounded-lg transition-colors"
                                >
                                  <Icon
                                    icon="mdi:paperclip"
                                    className="text-sm"
                                  />
                                  Attachments
                                </button>
                                {role === "consultant-physio" ? (
                                  <button
                                    onClick={() => {
                                      setSelectedPatient(patient);
                                      navigate(
                                        `/patient-overview/${patient.patientID}`
                                      );
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-lg transition-colors"
                                  >
                                    <Icon icon="mdi:eye" className="text-sm" />
                                    Overview
                                  </button>
                                ) : null}
                              </>
                            ) : null}
                            <button
                              onClick={() => {
                                setSelectedPatient(patient);
                                setIsDischargeModalOpen(true);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors"
                            >
                              <Icon
                                icon="mdi:file-document"
                                className="text-sm"
                              />
                              Discharge Summary
                            </button>

                            {role === "junior-physio" ? null : (
                              <button
                                onClick={() => {
                                  setSelectedPatient(patient);
                                  navigate(
                                    `/bills-and-payments/${patient.patientID}`
                                  );
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition-colors"
                              >
                                <Icon
                                  icon="mdi:rotate-left"
                                  width="24"
                                  height="24"
                                />
                                Bill Generations
                              </button>
                            )}
                            {role === "consultant-physio" ||
                            role === "junior-physio" ? null : (
                              <button
                                onClick={() => {
                                  setSelectedPatient(patient);
                                  setIsModalOpen(true);
                                }}
                                title="Edit"
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-600 hover:bg-orange-700 text-white text-xs font-medium rounded-lg transition-colors"
                              >
                                <Icon
                                  icon="mdi:account-edit"
                                  width="24"
                                  height="24"
                                />
                              </button>
                            )}
                            {role === "consultant-physio" ? (
                              <button
                                onClick={() => {
                                  setSelectedPatient(patient);
                                  setDeleteModalOpen(true);
                                }}
                                title="Delete"
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors"
                              >
                                <Icon
                                  icon="mdi:delete-forever"
                                  width="24"
                                  height="24"
                                />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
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
                      className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                        currentPage === 1
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                        currentPage === totalPages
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
                          {Math.min(
                            currentPage * pageSize,
                            filteredPatients.length
                          )}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium">
                          {filteredPatients.length}
                        </span>{" "}
                        results
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`relative inline-flex items-center px-3 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${
                            currentPage === 1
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
                          className={`relative inline-flex items-center px-3 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${
                            currentPage === totalPages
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
      {/* Delete Confirmation Modal */}
      <Modal
        title="Confirm Deletion"
        open={deleteModalOpen}
        onCancel={() => setDeleteModalOpen(false)}
        footer={[
          <button
            key="cancel"
            onClick={() => setDeleteModalOpen(false)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel{" "}
          </button>,
          <button
            key="delete"
            onClick={handleDeletePatient}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md ml-4"
          >
            Delete
          </button>,
        ]}
      >
        <p>
          Are you sure you want to delete patient{" "}
          <span className="font-bold">
            {" "}
            "{selectedPatient.name}" (ID: {selectedPatient.patientID})?{" "}
          </span>
          This action cannot be undone.
        </p>
      </Modal>

      {/* Discharge Summary Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <Icon icon="mdi:file-document" className="text-xl text-red-600" />
            <span>Discharge Summary</span>
          </div>
        }
        open={isDischargeModalOpen}
        onCancel={() => setIsDischargeModalOpen(false)}
        footer={null}
        width={900}
      >
        {selectedPatient && <Summery patient={selectedPatient} />}
      </Modal>

      <Modal
        title="Patient Registration"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={[
          <button
            key="cancel"
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>,
        ]}
        className="min-w-[900px]"
      >
        <PatientForm
          selectedPatient={selectedPatient}
          onSave={fetchPatients}
          fetchPatientData={fetchPatients}
          onCancel={handleCancel}
        />
      </Modal>
    </div>
  );
};

export default ViewPatients;
