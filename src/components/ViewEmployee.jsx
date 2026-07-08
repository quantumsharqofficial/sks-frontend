import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import toast, { Toaster } from "react-hot-toast";
import Axios from "../utils/Axios";
function ViewEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    employee_ID: "",
    name: "",
    DoB: "",
    gender: "",
    maritalStatus: "",
    address: "",

    baseSalary: "",
    hireDate: "",

    checkinStart: "",
    checkoutStart: "",
    checkinEnd: "",
    checkoutEnd: "",

    photo: null, // 👈 add this
  });

  const formattedDate = (dateString) => {
    if (!dateString) return "";
    return dateString.split("T")[0];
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

  useEffect(() => {
    if (id) {
      getEmployeeDetailsById();
    }
  }, [id]);
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <Toaster />
      <div className="max-w-5xl mx-auto">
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
                Details
              </div>
            </li>
          </ol>
        </nav>

        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-800 bg-yellow-500 px-4 py-3 rounded-xl shadow-md flex justify-between">
          <span>View Employee</span>

          <button
            onClick={() => navigate(-1)}
            className="text-gray-800 hover:text-black transition duration-200"
          >
            <Icon icon="mdi:arrow-left" width="28" height="28" />
          </button>
        </h1>

        {/* Form Container */}
        <div className="px-8 py-4 bg-white rounded-lg shadow-lg">
          <form>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {formData.photo && (
                <img
                  src={
                    typeof formData.photo === "string"
                      ? formData.photo
                      : URL.createObjectURL(formData.photo)
                  }
                  alt="Preview"
                  className="mt-3 w-32 h-32 object-cover rounded-lg"
                />
              )}
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  value={formData.name}
                  required
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                />
              </div>

              {/* Employee ID */}
              <div>
                <label
                  htmlFor="employee_ID"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Employee ID
                </label>
                <input
                  id="employee_ID"
                  type="text"
                  name="employee_ID"
                  placeholder="Enter Employee ID"
                  value={formData.employee_ID}
                  required
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                />
              </div>

              {/* Date of Birth */}
              <div>
                <label
                  htmlFor="DoB"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Date of Birth
                </label>
                <input
                  id="DoB"
                  type="date"
                  name="DoB"
                  value={formattedDate(formData.DoB)}
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                />
              </div>

              {/* Gender */}
              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Base Salary */}
              <div>
                <label
                  htmlFor="baseSalary"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Base Salary(Per Month)
                </label>
                <input
                  id="baseSalary"
                  type="number"
                  name="baseSalary"
                  placeholder="Enter Base Salary"
                  value={formData.baseSalary}
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                />
              </div>
              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter Address"
                  value={formData.address}
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                  rows="3"
                ></textarea>
              </div>
              {/* Hire Date */}
              <div>
                <label
                  htmlFor="hireDate"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Hire Date
                </label>
                <input
                  id="hireDate"
                  type="date"
                  name="hireDate"
                  value={formattedDate(formData.hireDate)}
                  className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD] transition duration-300 ease-in-out"
                />
              </div>

              {/* Check-in Box */}
              <div className="col-span-1 sm:col-span-2 bg-gray-50 p-6 rounded-xl shadow-md">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-4">
                  Check-In Time
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Check-in Start */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Time
                    </label>
                    <input
                      type="time"
                      name="checkinStart"
                      value={formData.checkinStart}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Check-in End */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Time
                    </label>
                    <input
                      type="time"
                      name="checkinEnd"
                      value={formData.checkinEnd}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>

              {/* Check-out Box */}
              <div className="col-span-1 sm:col-span-2 bg-gray-50 p-6 rounded-xl shadow-md">
                <h2 className="text-lg font-semibold text-[#19A0AD] mb-4">
                  Check-Out Time
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Checkout Start */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Time
                    </label>
                    <input
                      type="time"
                      name="checkoutStart"
                      value={formData.checkoutStart}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>

                  {/* Checkout End */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Time
                    </label>
                    <input
                      type="time"
                      name="checkoutEnd"
                      value={formData.checkoutEnd}
                      className="border border-gray-300 rounded-lg w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#19A0AD]"
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* 
            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition duration-300 ease-in-out"
              >
                Back
              </button>

              <button
                type="submit"
                className="bg-[#19A0AD] text-white px-6 py-2 rounded-lg hover:bg-[#15838A] transition duration-300 ease-in-out"
              >
                {id ? "Update" : "Add"}
              </button>
            </div> */}
          </form>
        </div>
      </div>
    </div>
  );
}

export default ViewEmployee;
