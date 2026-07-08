import React, { useState } from "react";
import Axios from "../../utils/Axios";
import { toast } from "react-hot-toast";
import { useParams } from "react-router-dom";

const BasicRehabForm = ({ setActiveTab }) => {
  const params = useParams();
  const { id: patientID } = params;

  const today = new Date().toISOString().split("T")[0];

  const [painValue, setPainValue] = useState(5);

  const [formData, setFormData] = useState({
    patientID: patientID,
    assesmentDate: new Date().toISOString().split("T")[0],
    diagnosis: "",
    treatmentGiven: "",
    treatmentDate: "", // Format: mm/dd/yyyy
    package: "",
    followUp: "", // Format: mm/dd/yyyy
    reviewDate: "", // Format: mm/dd/yyyy
    contradiction: "",
    category: "", // Example value: "Moderate"
    investigationDone: "",
    targetingMuscle: "",
    targetingJoint: "",
    painRating: 5, //
    assessmentDoneBy: "",
  });

  const handleSliderChange = (e) => {
    const newValue = e.target.value;
    setPainValue(newValue);
    setFormData((prevData) => ({
      ...prevData,
      painRating: parseInt(newValue),
    }));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await Axios.post("/rehabBasic/new", formData);

      // Success handling
      toast.success("Patient data Added!");
      setActiveTab("parq");
    } catch (error) {
      // Error handling
      toast.error("Error Adding Basic Assessment data!");
      console.log(error);
    }
  };
  return (
    <div className="bg-white px-4 py-2 mt-4 rounded-xl">
      <form
        onSubmit={handleSubmit}
        className="my-6 rounded-lg flex flex-col justify-center overflow-x-hidden"
      >
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex flex-col max-sm:w-full w-full">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">Patient ID</label>
            </div>
            <div>
              <input
                type="text"
                name="patientID"
                value={patientID}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="patientID"
              />
            </div>
          </div>

          <div className="flex flex-col max-sm:w-full w-full ">
            <label className="mb-2 text-gray-700 font-semibold">
              Date of Assessment
            </label>
            <input
              type="date"
              name="assesmentDate"
              value={formData.assesmentDate}
              onChange={handleInputChange}
              className="p-2 border h-14 bg-inputbg rounded outline-none"
              disabled
            />
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="mt-4 w-full">
            <h4 className="mb-2 text-gray-700 font-semibold">Diagnosis</h4>
            <textarea
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleInputChange}
              className="resize-none w-full h-14  border p-2 rounded-md"
            />
          </div>
          <div className="flex flex-col space-y-2 mt-4 w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Treatment Given
              </label>
            </div>
            <div>
              <input
                type="date"
                name="treatmentGiven"
                value={formData.treatmentGiven}
                onChange={handleInputChange}
                max={today}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col flex-wrap space-y-2 mt-4 w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Package
              </label>
            </div>
            <div>
              <input
                type="text"
                name="package"
                value={formData.package}
                onChange={handleInputChange}
                max={today}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col w-full mt-4">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">Category</label>
            </div>
            <div>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              >
                <option value="">Select Category</option>
                <option value="Beginner">Beginner</option>
                <option value="Moderate">Moderate</option>
                <option value="Active">Active</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">FollowUp</label>
            </div>
            <div>
              <input
                type="text"
                name="followUp"
                value={formData.followUp}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Neck exercises"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">ReviewDate</label>
            </div>
            <div>
              <input
                type="date"
                name="reviewDate"
                value={formData.reviewDate}
                onChange={handleInputChange}
                className="p-2 border h-14 bg-inputbg rounded outline-none w-full"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Contradiction
              </label>
            </div>
            <div>
              <input
                type="text"
                name="contradiction"
                value={formData.contradiction}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Investigation Done
              </label>
            </div>
            <div>
              <input
                type="text"
                name="investigationDone"
                value={formData.investigationDone}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Targeting Muscle
              </label>
            </div>
            <div>
              <input
                type="text"
                name="targetingJoint"
                value={formData.targetingJoint}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Dust"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Targeting Joint
              </label>
            </div>
            <div>
              <input
                type="text"
                name="targetingMuscle"
                value={formData.targetingMuscle}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Additional info"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="w-full rounded-md flex flex-col">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">
                Rate your pain (1 is least pain, 10 is most pain)
              </label>
            </div>

            <div className="flex">
              <input
                type="range"
                id="pain-slider"
                min="1"
                max="10"
                value={painValue}
                onChange={handleSliderChange}
                className="w-[90%] bg-linear-to-r from-[#19A0AD] via-teal-200 to-white border h-14 bg-inputbg rounded outline-none appearance-none cursor-pointer"
              />
              <div className="ml-3 flex items-center justify-center outline-none">
                <p className="text-2xl font-bold  border bg-inputbg rounded-full h-14 w-16 flex items-center justify-center">
                  {painValue || 0}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Assessment Done By
              </label>
            </div>
            <div>
              <input
                type="text"
                name="assessmentDoneBy"
                value={formData.assessmentDoneBy}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Crocin, Dart"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <button
            type="submit"
            className="w-60 h-14 bg-teal-700 text-white py-2 rounded-md flex items-center justify-center"
          >
            Add Basic Assessment
          </button>
        </div>
      </form>
    </div>
  );
};

export default BasicRehabForm;
