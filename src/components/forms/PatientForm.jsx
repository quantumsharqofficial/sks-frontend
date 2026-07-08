import React, { useState, useEffect } from "react";
import axios from "../../utils/Axios";
import { toast } from "react-hot-toast";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

const PatientForm = ({
  selectedPatient,
  onSave,
  fetchPatientData,
  onCancel,
}) => {
  const [isEmployed, setIsEmployed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    height: "",
    weight: "",
    guardianName: "",
    address: "",
    occupation: "",
    contactNo: "",
    gender: "",
    disability: "",
    type: "",
  });

  useEffect(() => {
    if (selectedPatient) {
      setFormData(selectedPatient);
      setIsEmployed(!!selectedPatient?.occupation);
    }
  }, [selectedPatient]);

  const handleCheckboxChange = () => {
    setIsEmployed(!isEmployed);
    if (isEmployed) {
      setFormData((prev) => ({ ...prev, occupation: "" }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ["age", "height", "weight"];
    setFormData((prev) => ({
      ...prev,
      [name]: numericFields.includes(name) ? Number(value) || "" : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      let response;
      if (selectedPatient?.patientID) {
        response = await axios.put(
          `/patient/update-patient/${selectedPatient.patientID}`,
          formData
        );
        toast.success("Patient Updated!");
      } else {
        response = await axios.post("/patient/new-patient", formData);
        if (response.status === 201) toast.success("Patient Added!");
      }

      if (onSave) onSave();
      if (fetchPatientData) fetchPatientData();
      if (onCancel) onCancel();
      setFormData({});
      setIsEmployed(false);
    } catch (error) {
      console.error("Error processing patient data:", error);
      toast.error(
        error.message === "Request failed with status code 401"
          ? "You reached the patient limit."
          : "Try again later!"
      );
      if (onCancel) onCancel();
      if (fetchPatientData) fetchPatientData();
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            label: "Name of Patient",
            name: "name",
            type: "text",
            required: true,
          },
          { label: "Email (optional)", name: "email", type: "email" },
          { label: "Age", name: "age", type: "text", maxLength: 3 },
          { label: "Height (cm)", name: "height", type: "text", maxLength: 3 },
          { label: "Weight (kg)", name: "weight", type: "text", maxLength: 3 },
          { label: "Guardian Name", name: "guardianName", type: "text" },
          { label: "Address", name: "address", type: "text" },
          ...(isEmployed
            ? [{ label: "Occupation", name: "occupation", type: "text" }]
            : []),
        ].map((field) => (
          <div key={field.name} className="flex flex-col">
            <label className="text-gray-700 font-semibold mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              value={formData?.[field.name] || ""}
              onChange={handleInputChange}
              className="p-2 border-2 rounded border-gray-300 outline-none h-8 w-full"
              maxLength={field.maxLength}
              required={field.required}
            />
          </div>
        ))}

        <div className="flex flex-col">
          <label className="text-gray-700 font-semibold mb-1">Phone</label>
          <PhoneInput
            defaultCountry="in"
            name="contactNo"
            value={formData?.contactNo || ""}
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, contactNo: value }))
            }
            inputStyle={{
              width: "100%",
              height: "32px",
              borderRadius: "0.375rem",
            }}
            buttonStyle={{ borderRadius: "0.375rem 0 0 0.375rem" }}
          />
        </div>

        {[
          {
            label: "Gender",
            name: "gender",
            options: [
              { value: "", label: "Select" },
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
              { value: "Other", label: "Other" },
            ],
          },
          {
            label: "Disability",
            name: "disability",
            options: [
              { value: "", label: "Select" },
              { value: "No", label: "No" },
              { value: "Yes", label: "Yes" },
            ],
          },
          {
            label: "Patient Type",
            name: "type",
            required: true,
            options: [
              { value: "", label: "Select" },
              { value: "General", label: "General" },
              { value: "Rehab", label: "Rehab" },
            ],
          },
        ].map((select) => (
          <div key={select.name} className="flex flex-col">
            <label className="text-gray-700 font-semibold mb-1">
              {select.label}
            </label>
            <select
              name={select.name}
              value={formData?.[select.name] || ""}
              onChange={handleInputChange}
              className="px-2 border-2 rounded border-gray-300 outline-none h-8 w-full"
              required={select.required}
            >
              {select.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ))}

        <div className="flex items-center col-span-full lg:col-span-1">
          <input
            type="checkbox"
            checked={isEmployed}
            onChange={handleCheckboxChange}
            className="mr-2 h-5 w-5 text-teal-600 rounded"
          />
          <label className="text-gray-700 font-semibold">Is Employed?</label>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
        >
          {selectedPatient?.patientID ? "Update Patient" : "Add Patient"}
        </button>
      </div>
    </div>
  );
};

export default PatientForm;
