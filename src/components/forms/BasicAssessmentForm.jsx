import React, { useState, useEffect } from "react";
import Axios from "../../utils/Axios";
import Select from "react-select";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

const BasicAssessmentForm = () => {
  const params = useParams();
  const { id: patientID } = params;
  const navigate = useNavigate();

  const [painValue, setPainValue] = useState(5);
  const [conditionWorse, setConditionWorse] = useState([]);
  const [conditionBetter, setConditionBetter] = useState([]);
  const [customConditionBetter, setCustomConditionBetter] = useState("");
  const [customConditionWorse, setCustomConditionWorse] = useState("");
  const [customMedicalInfo, setCustomMedicalInfo] = useState("");
  const [customPrevMedicalInfo, setCustomPrevMedicalInfo] = useState("");
  const [prevMedicalIntervention, setPrevMedicalIntervention] = useState([]);
  const [medicalInformation, setMedicalInformation] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const condition = [
    { name: "Bending" },
    { name: "Sitting" },
    { name: "Rising" },
    { name: "Changing Positions" },
    { name: "Movement" },
    { name: "Rest" },
    { name: "Standing" },
    { name: "Walking" },
    { name: "Lying" },
    { name: "Heat" },
    { name: "Ice" },
    { name: "Medication" },
    { name: "Better in AM" },
    { name: "Better as day progresses" },
    { name: "Better in PM" },
    { name: "N/A Cast Just Removed" },
  ];

  const conditionWorseOption = [
    { name: "Bending" },
    { name: "Sitting" },
    { name: "Rising" },
    { name: "Prolonged Prositionig" },
    { name: "Worse as day progresses" },
    { name: "Movement" },
    { name: "Standing" },
    { name: "Walking" },
    { name: "Lying" },
    { name: "N/A Cast Just Removed" },
    { name: "Rest" },
    { name: "Stair" },
    { name: "Cough" },
    { name: "Worse in AM" },
    { name: "Sneeze" },
    { name: "Deep Breath" },
    { name: "Medication" },
    { name: "Worse in PM" },
  ];

  const medicalInfo = [
    { name: "Difficulty Swallowing" },
    { name: "Arthritis" },
    { name: "High Blood Pressure" },
    { name: "Heart Trouble" },
    { name: "Arthritis" },
    { name: "Pacemaker" },
    { name: "Epilepsy/Seizure" },
    { name: "History of Drug Abuse" },
    { name: "Myofascial Pain" },
    { name: "Cancer" },
    { name: "Motion Sickness" },
    { name: "Fever/Chills/Sweats" },
    { name: "Unexplainable Weight Loss" },
    { name: "Blood Clots" },
    { name: "Shortness of Breath" },
    { name: "History of Smoking" },
    { name: "Diabetes" },
    { name: "Fibromyalgia" },
    { name: "Stroke" },
    { name: "Osteoporous" },
    { name: "Anemia" },
    { name: "Bleeding Problem" },
    { name: "HIV/Hepatitis" },
    { name: "History of Alcohol Abuse" },
    { name: "Depression/Anxiety" },
    { name: "Pregnancy" },
  ];

  const preMedicalInfo = [
    { name: "X Ray MRI" },
    { name: "CatScan" },
    { name: "Injection" },
  ];

  const initialDataform = {
    patientID: patientID,
    assessmentDate: new Date().toISOString().split("T")[0],
    mainComplaint: "",
    injury: "",
    injuryDate: "",
    surgeryDate: "",
    injuryDescription: "",
    therapy: "",
    therapyDate: "",
    presentCondition: "",
    currentSymptoms: "",
    surgicalHistory: "",
    doctorReferral: "",
    conditionWorse: [],
    conditionBetter: [],
    prevMedicalIntervention: [],
    medicalInformation: [],
    earlierMedication: "",
    allergies: "",
    additionalInfo: "",
    endGoal: "",
    painScale: painValue,
  };

  const [formData, setFormData] = useState({
    ...initialDataform,
    conditionBetter: [],
    conditionWorse: [],
    prevMedicalIntervention: [],
    medicalInformation: [],
  });

  const handleSliderChange = (e) => {
    const newValue = e.target.value;
    setPainValue(newValue);
    setFormData((prevData) => ({
      ...prevData,
      painScale: parseInt(newValue),
    }));
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  useEffect(() => {
    const fetchPatientDatabydate = async () => {
      try {
        const response = await Axios.get(`/assesment/get/${patientID}`);

        // console.log(response.data.response);

        if (response.data.response) {
          setFormData(response?.data?.response);
          setConditionBetter(response.data.response.conditionBetter);
          setConditionWorse(response.data.response.conditionWorse);
          setMedicalInformation(response.data.response.medicalInformation);
          setPainValue(response.data.response.painScale);
          setPrevMedicalIntervention(
            response.data.response.prevMedicalIntervention
          );
        } else {
          setFormData(initialDataform);
        }
      } catch (error) {
        console.error("Error fetching patient data:", error);
      }
    };

    fetchPatientDatabydate();
  }, [patientID]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await Axios.post("/assesment/new", formData);

      // Success handling
      toast.success("Patient data Added!");
      navigate(-1);
    } catch (error) {
      // Error handling
      toast.error("Error Adding Basic Assessment data!");
      console.log(error);
    }
  };

  const handleEdit = async (event) => {
    event.preventDefault();

    try {
      const response = await Axios.put(
        `/assesment/update/${patientID}`,
        formData
      );

      // Success handling
      toast.success("Patient data Updated!");
      navigate(-1);
    } catch (error) {
      // Error handling
      toast.error("Error Adding Basic Assessment data!");
      console.log(error);
    }
  };

  const handleMultiSelectChange = (e, setFieldValue, fieldName) => {
    setFieldValue(e.value);
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: e.value,
    }));
  };

  const handleCustomConditionAdd = (type) => {
    if (type === "conditionBetter" && customConditionBetter) {
      const newCustomOption = { name: customConditionBetter };
      const updatedConditions = [...conditionBetter, newCustomOption];

      setConditionBetter(updatedConditions);
      setFormData((prevData) => ({
        ...prevData,
        conditionBetter: updatedConditions,
      }));

      setCustomConditionBetter("");
    } else if (type === "conditionWorse" && customConditionWorse) {
      const newCustomOption = { name: customConditionWorse };
      const updatedConditions = [...conditionWorse, newCustomOption];

      setConditionWorse(updatedConditions);
      setFormData((prevData) => ({
        ...prevData,
        conditionWorse: updatedConditions,
      }));

      setCustomConditionWorse("");
    } else if (type === "medicalInformation" && customMedicalInfo) {
      const newCustomOption = { name: customMedicalInfo };
      const updatedInfo = [...medicalInformation, newCustomOption];

      setMedicalInformation(updatedInfo);
      setFormData((prevData) => ({
        ...prevData,
        medicalInformation: updatedInfo,
      }));

      setCustomMedicalInfo("");
    } else if (type === "prevMedicalInfo" && customPrevMedicalInfo) {
      const newCustomOption = { name: customPrevMedicalInfo };
      const updatedPrevInfo = [...prevMedicalIntervention, newCustomOption];

      setPrevMedicalIntervention(updatedPrevInfo);
      setFormData((prevData) => ({
        ...prevData,
        prevMedicalIntervention: updatedPrevInfo,
      }));

      setCustomPrevMedicalInfo("");
    }
  };

  return (
    <div className="bg-white px-4 py-2 mt-4 rounded-xl">
      <div
        className="flex items-center gap-2 my-4 bg-gray-500 text-white hover:bg-gray-600 py-2 px-4 text-xl w-fit  rounded-md cursor-pointer"
        onClick={() => navigate(-1)}
      >
        <Icon icon="mdi:chevron-left" width="24" height="24" />
        <span>Back</span>
      </div>
      {/* add to condition worse input*/}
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
              name="assessmentDate"
              value={formData.assessmentDate}
              onChange={handleInputChange}
              className="p-2 border h-14 bg-inputbg rounded outline-none"
              max={today}
            />
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="mt-4 w-full">
            <h4 className="mb-2 text-gray-700 font-semibold">
              Chief Complaint
            </h4>
            <textarea
              name="mainComplaint"
              value={formData.mainComplaint}
              onChange={handleInputChange}
              className="bg-inputbg resize-none w-full h-14 outline-none border p-2 rounded-md"
            />
          </div>

          <div className="mt-5 w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Injury (if any)
              </label>
            </div>
            <div>
              <select
                name="injury"
                value={formData.injury}
                onChange={handleInputChange}
                className="p-2 border h-14 bg-inputbg rounded outline-none w-full"
              >
                <option value="">Select an option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
        </div>

        {formData.injury === "Yes" && (
          <div className="flex justify-between gap-4">
            <div className="flex flex-col space-y-2 mt-2 w-full">
              <div>
                <label className="mb-3 text-gray-700 font-semibold">
                  Date of injury
                </label>
              </div>
              <div>
                <input
                  type="date"
                  name="injuryDate"
                  value={formData.injuryDate}
                  onChange={handleInputChange}
                  max={today}
                  className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                />
              </div>
            </div>

            <div className="w-full">
              <h4 className="mt-3 text-gray-700 font-semibold">
                Briefly describe how you were injured?
              </h4>
              <textarea
                name="injuryDescription"
                value={formData.injuryDescription}
                onChange={handleInputChange}
                className="bg-inputbg  w-full h-14 outline-none border p-2 rounded-md"
              />
            </div>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <div className="flex flex-col flex-wrap space-y-2 mt-3 w-full">
            <div>
              <label className="mb-3 text-gray-700 font-semibold">
                Date of surgery
              </label>
            </div>
            <div>
              <input
                type="date"
                name="surgeryDate"
                value={formData.surgeryDate}
                onChange={handleInputChange}
                max={today}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              />
            </div>
          </div>

          <div className="w-full rounded-md flex flex-col mt-3">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">
                Rate your Pain Sacle (1 is least pain, 10 is most pain)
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
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div className="mb-2">
              <label className="text-gray-700 font-semibold">
                Therapy (if any)
              </label>
            </div>
            <div>
              <select
                name="therapy"
                value={formData.therapy}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              >
                <option value="" disabled>
                  Select an option
                </option>{" "}
                {/* Optional default placeholder */}
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>

          {formData.therapy === "Yes" && (
            <div className="flex flex-col w-full">
              <div className="mb-2">
                <label className="text-gray-700 font-semibold">
                  Therapy Date (if any)
                </label>
              </div>
              <div>
                <input
                  type="date"
                  name="therapyDate"
                  value={formData.therapyDate}
                  onChange={handleInputChange}
                  className="p-2 border h-14 bg-inputbg rounded outline-none w-full"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Present Condition
              </label>
            </div>
            <div>
              <select
                name="presentCondition"
                value={formData.presentCondition}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              >
                <option value="">Select</option>
                <option value="Same">Same</option>
                <option value="Worse">Worse</option>
                <option value="Better">Better</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Current Symptoms
              </label>
            </div>
            <div>
              <select
                name="currentSymptoms"
                value={formData.currentSymptoms}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
              >
                <option value="">Select</option>
                <option value="Constant">Constant</option>
                <option value="Intermittent">Intermittent</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Surgical History (if any)
              </label>
            </div>
            <div>
              <input
                type="text"
                name="surgicalHistory"
                value={formData.surgicalHistory}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Surgical History"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Referral Doctor (if any)
              </label>
            </div>
            <div>
              <input
                type="text"
                name="doctorReferral"
                value={formData.doctorReferral}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Referral"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col my-5  w-full md:w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                What makes the condition better?
              </label>
            </div>
            <div className="w-full relative">
              <Select
                isMulti
                value={conditionBetter}
                options={condition}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option.name}
                onChange={(selectedOptions) => {
                  setConditionBetter(selectedOptions);
                  setFormData((prevData) => ({
                    ...prevData,
                    conditionBetter: selectedOptions,
                  }));
                }}
                placeholder="Select"
                className="w-full"
              />

              {/* <MultiSelect
                value={conditionBetter}
                options={condition}
                itemClassName="text-[#19A0AD]"
                onChange={(e) =>
                  handleMultiSelectChange(
                    e,
                    setConditionBetter,
                    "conditionBetter"
                  )
                }
                optionLabel="name"
                placeholder="Select"
                className="w-full border h-14 bg-inputbg rounded outline-none appearance-none"
              /> */}
              <div className="mt-4 flex items-center">
                <input
                  type="text"
                  value={customConditionBetter}
                  onChange={(e) => setCustomConditionBetter(e.target.value)}
                  placeholder="Add custom condition"
                  className="w-full h-12 border bg-inputbg rounded px-4 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCustomConditionAdd("conditionBetter")}
                  className="ml-2 h-12 px-4 bg-[#19A0AD] text-white rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col my-5  w-full md:w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                What makes the condition Worse?
              </label>
            </div>
            <div className="relative">
              <Select
                isMulti
                value={conditionWorse}
                options={conditionWorseOption}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option.name}
                onChange={(selectedOptions) => {
                  setConditionWorse(selectedOptions);
                  setFormData((prevData) => ({
                    ...prevData,
                    conditionWorse: selectedOptions,
                  }));
                }}
                placeholder="Select"
                className="w-full"
              />

              {/* <MultiSelect
                value={conditionWorse}
                options={conditionWorseOption}
                itemClassName="text-[#19A0AD]"
                onChange={(e) =>
                  handleMultiSelectChange(
                    e,
                    setConditionWorse,
                    "conditionWorse"
                  )
                }
                optionLabel="name"
                placeholder="Select"
                className="w-full border h-14 bg-inputbg rounded outline-none appearance-none"
              /> */}
              <div className="mt-4 flex items-center">
                <input
                  type="text"
                  value={customConditionWorse}
                  onChange={(e) => setCustomConditionWorse(e.target.value)}
                  placeholder="Add custom condition"
                  className="w-full h-12 border bg-inputbg rounded px-4 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCustomConditionAdd("conditionWorse")}
                  className="ml-2 h-12 px-4 bg-[#19A0AD] text-white rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col mt-2  w-full md:w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Medical Information
              </label>
            </div>
            <div className="w-full relative">
              <Select
                isMulti
                value={medicalInformation}
                options={medicalInfo}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option.name}
                onChange={(selectedOptions) => {
                  setMedicalInformation(selectedOptions);
                  setFormData((prevData) => ({
                    ...prevData,
                    medicalInformation: selectedOptions,
                  }));
                }}
                placeholder="Select"
                className="w-full"
              />

              {/* <MultiSelect
                value={medicalInformation}
                options={medicalInfo}
                itemClassName="text-[#19A0AD]"
                onChange={(e) =>
                  handleMultiSelectChange(
                    e,
                    setMedicalInformation,
                    "medicalInformation"
                  )
                }
                optionLabel="name"
                placeholder="Select"
                className="w-full border h-14 bg-inputbg rounded outline-none appearance-none"
              /> */}
              <div className="mt-4 flex items-center">
                <input
                  type="text"
                  value={customMedicalInfo}
                  onChange={(e) => setCustomMedicalInfo(e.target.value)}
                  placeholder="Add custom medical information"
                  className="w-full h-12 border bg-inputbg rounded px-4 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCustomConditionAdd("medicalInformation")}
                  className="ml-2 h-12 px-4 bg-[#19A0AD] text-white rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col mt-2  w-full md:w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Previous medical intervention?
              </label>
            </div>
            <div className="w-full relative">
              <Select
                isMulti
                value={prevMedicalIntervention}
                options={preMedicalInfo}
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option.name}
                onChange={(selectedOptions) => {
                  setPrevMedicalIntervention(selectedOptions);
                  setFormData((prevData) => ({
                    ...prevData,
                    prevMedicalIntervention: selectedOptions,
                  }));
                }}
                placeholder="Select"
                className="w-full"
              />

              {/* <MultiSelect
                value={prevMedicalIntervention}
                options={preMedicalInfo}
                itemClassName="text-[#19A0AD]"
                onChange={(e) =>
                  handleMultiSelectChange(
                    e,
                    setPrevMedicalIntervention,
                    "prevMedicalIntervention"
                  )
                }
                optionLabel="name"
                placeholder="Select"
                className="w-full border h-14 bg-inputbg rounded outline-none appearance-none"
              /> */}
              <div className="mt-4 flex items-center">
                <input
                  type="text"
                  value={customPrevMedicalInfo}
                  onChange={(e) => setCustomPrevMedicalInfo(e.target.value)}
                  placeholder="Add custom intervention"
                  className="w-full h-12 border bg-inputbg rounded px-4 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCustomConditionAdd("prevMedicalInfo")}
                  className="ml-2 h-12 px-4 bg-[#19A0AD] text-white rounded"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Allergies (if any)
              </label>
            </div>
            <div>
              <input
                type="text"
                name="allergies"
                value={formData.allergies}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Dust"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Any Other Info you wish to tell us
              </label>
            </div>
            <div>
              <input
                type="text"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Additional info"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 mt-4">
          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                Earlier Medication Taken (if any)
              </label>
            </div>
            <div>
              <input
                type="text"
                name="earlierMedication"
                value={formData.earlierMedication}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="Crocin, Dart"
              />
            </div>
          </div>

          <div className="flex flex-col w-full">
            <div>
              <label className="mb-2 text-gray-700 font-semibold">
                End Goals
              </label>
            </div>
            <div>
              <input
                type="text"
                name="endGoal"
                value={formData.endGoal}
                onChange={handleInputChange}
                className="p-2 border w-full h-14 bg-inputbg rounded outline-none"
                placeholder="What you want to achieve?"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          {!formData._id ? (
            <button
              type="submit"
              onClick={handleSubmit}
              className="w-60 h-14 bg-indigo-700 text-white py-2 rounded-md flex items-center justify-center"
            >
              Add Basic Assessment
            </button>
          ) : (
            <button
              type="submit"
              onClick={handleEdit}
              className="w-60 h-14 bg-indigo-700 text-white py-2 rounded-md flex items-center justify-center"
            >
              Update Basic Assessment
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BasicAssessmentForm;
