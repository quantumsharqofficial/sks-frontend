import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import toast, { Toaster } from "react-hot-toast";
import Axios from "../utils/Axios";
function AddEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    employee_ID: "",
    name: "",
    DoB: "",
    gender: "",
    maritalStatus: "",
    address: "",
    work_role: "",

    baseSalary: "",
    hireDate: "",

    checkinStart: "",
    checkoutStart: "",
    checkinEnd: "",
    checkoutEnd: "23:59",

    photo: null, // 👈 add this

    degreeCompletionYear: "",
    degreeType: "",
    previousExperience: "",
    employmentType: "",
    email: "",
    fatherName: "",
    fatherPhone: "",
    motherName: "",
    motherPhone: "",
    mobileNumber: "",
    emergencyContactNumber: "",
    bloodGroup: "",
    medicalDetails: "",
  });

  const workRoles = [
    "Consultant Physio",
    "Lead Physio",
    "Senior Physio",
    "Junior Physio",
    "Intern",
    "Receptionist",
    "Accounts Management",
  ];

  const formattedDate = (dateString) => {
    if (!dateString) return "";
    return dateString.split("T")[0];
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const getEmployeeDetailsById = async () => {
    if (!id) return; // safety check
    try {
      const response = await Axios.get(`/employee/get-employee/${id}`);
      setFormData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      await Axios.post("/employee/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Employee added successfully!");
      setTimeout(() => {
        toast.dismiss();
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error("Failed to add employee.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      await Axios.put(`/employee/update-employee/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Employee updated successfully!");
      setTimeout(() => {
        toast.dismiss();
        navigate(-1);
      }, 1500);
    } catch (error) {
      toast.error("Failed to update employee.");
    } finally {
      setIsSubmitting(false);
    }
  };
  useEffect(() => {
    if (id) {
      getEmployeeDetailsById();
    }
  }, [id]);
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <Toaster />
      <div className="max-w-full mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
            <li className="inline-flex items-center font-medium text-[#19A0AD]">
              Employees
            </li>
            <li>
              <div className="flex items-center font-medium text-[#878e8e]">
                <Icon
                  icon="ri:arrow-right-s-line"
                  width="28"
                  height="28"
                  className="text-[#19A0AD]"
                />{" "}
                {id ? "Update" : "Add"}
              </div>
            </li>
          </ol>
        </nav>

        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-800 bg-yellow-500 px-4 py-3 rounded-xl shadow-md flex justify-between">
          <span>{id ? "Update Employee" : "Add New Employee"}</span>
          <button
            onClick={() => navigate(-1)}
            className="text-gray-800 hover:text-black transition duration-200"
          >
            <Icon icon="mdi:arrow-left" width="28" height="28" />
          </button>
        </h1>

        {/* Form Container */}
        <div className="max-w-full mx-auto p-6">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">
              {id ? "Update Employee" : "Add New Employee"}
            </h1>

            <form
              onSubmit={id ? handleUpdate : handleSubmit}
              className="space-y-10"
            >
              {/* ========== BASIC INFO SECTION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Basic Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Profile Photo */}
                  <div className="col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Photo
                    </label>

                    <input
                      type="file"
                      name="photo"
                      accept="image/*"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          photo: e.target.files[0],
                        })
                      }
                      className="border border-gray-300 rounded-xl w-full px-4 py-2"
                    />

                    {formData.photo && (
                      <img
                        src={
                          typeof formData.photo === "string"
                            ? formData.photo
                            : URL.createObjectURL(formData.photo)
                        }
                        alt="Preview"
                        className="mt-4 w-32 h-32 object-cover rounded-xl shadow"
                      />
                    )}
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Employee ID */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Employee ID
                    </label>
                    <input
                      type="text"
                      name="employee_ID"
                      value={formData.employee_ID}
                      onChange={handleInputChange}
                      required
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="label-style">Date of Birth</label>
                    <input
                      type="date"
                      name="DoB"
                      value={formattedDate(formData.DoB)}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Marital Status */}
                  <div>
                    <label className="label-style">Marital Status</label>
                    <select
                      name="maritalStatus"
                      value={formData.maritalStatus}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Status</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                    </select>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="label-style">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== ADDRESS SECTION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Address Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label-style">Mailing Address</label>
                    <textarea
                      name="mailingAddress"
                      value={formData.mailingAddress}
                      onChange={handleInputChange}
                      rows="3"
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Permanent Address</label>
                    <textarea
                      name="permanentAddress"
                      value={formData.permanentAddress}
                      onChange={handleInputChange}
                      rows="3"
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== JOB DETAILS SECTION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Job Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="label-style">Base Salary</label>
                    <input
                      type="number"
                      name="baseSalary"
                      value={formData.baseSalary}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Hire Date</label>
                    <input
                      type="date"
                      name="hireDate"
                      value={formattedDate(formData.hireDate)}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ========== JOB INFORMATION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Job Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  <div>
                    <label className="label-style">Work Role</label>
                    <select
                      name="work_role"
                      value={formData.work_role}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Work Role</option>
                      {workRoles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label-style">Team</label>
                    <input
                      type="text"
                      name="team"
                      value={formData.team}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Manager</label>
                    <input
                      type="text"
                      name="manager"
                      value={formData.manager}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Employment Type</label>
                    <select
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Type</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                    </select>
                  </div>

                  {/* Degree PDF */}
                  <div>
                    <label className="label-style">
                      Degree Certificate (PDF)
                    </label>
                    <input
                      type="file"
                      name="degreeptf"
                      accept="application/pdf"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          degreeptf: e.target.files[0],
                        })
                      }
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== CHECK TIME SECTION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Attendance Timing
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <label className="label-style">Check-in Start</label>
                    <input
                      type="time"
                      name="checkinStart"
                      value={formData.checkinStart}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Check-in End</label>
                    <input
                      type="time"
                      name="checkinEnd"
                      value={formData.checkinEnd}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Check-out Start</label>
                    <input
                      type="time"
                      name="checkoutStart"
                      value={formData.checkoutStart}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>
              {/* ========== EDUCATION SECTION ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Education Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="label-style">Degree Type</label>
                    <select
                      name="degreeType"
                      value={formData.degreeType}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Degree</option>
                      <option value="UG">UG</option>
                      <option value="PG">PG</option>
                    </select>
                  </div>

                  <div>
                    <label className="label-style">Completion Year</label>
                    <input
                      type="number"
                      name="degreeCompletionYear"
                      value={formData.degreeCompletionYear}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">
                      Previous Experience (Years)
                    </label>
                    <input
                      type="number"
                      name="previousExperience"
                      value={formData.previousExperience}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== CONTACT DETAILS ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Contact Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="label-style">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  <div>
                    <label className="label-style">Emergency Contact</label>
                    <input
                      type="tel"
                      name="emergencyContactNumber"
                      value={formData.emergencyContactNumber}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== PARENTS DETAILS ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Parents Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Father Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Father Name
                    </label>
                    <input
                      type="text"
                      name="fatherName"
                      value={formData.fatherName}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Father Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Father Phone
                    </label>
                    <input
                      type="tel"
                      name="fatherPhone"
                      value={formData.fatherPhone}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Mother Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mother Name
                    </label>
                    <input
                      type="text"
                      name="motherName"
                      value={formData.motherName}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Mother Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mother Phone
                    </label>
                    <input
                      type="tel"
                      name="motherPhone"
                      value={formData.motherPhone}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* ========== MEDICAL DETAILS ========== */}
              <div className="border-l-4 border-[#19A0AD] pl-6">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-6">
                  Medical Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="label-style">Blood Group</label>
                    <select
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    >
                      <option value="">Select Blood Group</option>
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>O+</option>
                      <option>O-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                    </select>
                  </div>

                  <div>
                    <label className="label-style">Medical Notes</label>
                    <textarea
                      name="medicalDetails"
                      value={formData.medicalDetails}
                      onChange={handleInputChange}
                      rows="3"
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="bg-gray-500 text-white px-6 py-2 rounded-xl hover:bg-gray-600"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`bg-[#19A0AD] text-white px-8 py-2 rounded-xl shadow-md ${
                    isSubmitting
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-[#15838A]"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {id ? "Updating..." : "Adding..."}
                    </div>
                  ) : id ? (
                    "Update Employee"
                  ) : (
                    "Add Employee"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;
