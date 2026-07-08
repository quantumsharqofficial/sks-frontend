import React, { useEffect, useState } from "react";

import Axios from "../../../utils/Axios";
import { toast } from "react-hot-toast";
import CreatableSelect from "react-select/creatable";

const ShoulderAssessmentForm = ({ patientID, generalAssesment }) => {
  const [painValue, setPainValue] = useState(5);
  const today = new Date().toISOString().split("T")[0];
  const initialDataform = {
    patientID,
    assessmentDate: new Date().toISOString().split("T")[0],
    presentHistory: "",
    pastHistory: "",
    surgicalHistory: "",
    painHistory: "",
    onset: "",
    duration: "",
    internalRotators: "",
    externalRotators: "",
    glenohumeralJoint: "",
    acromioclavicularJoint: "",
    scapuloHumeralRhythm: [],
    dressing: [],
    combing: [],
    washing: "",
    toileting: [],
    eating: [],
    impingement: [],
    instability: [],
    rotatorCuffPathology: [],
    stiffShoulder: [],
  };
  const [formData, setFormData] = useState(initialDataform);

  const handleSliderChange = (e) => {
    setPainValue(e.target.value);
  };
  const getShoulderAssessment = async () => {
    try {
      const response = await Axios.get(
        `/shoulder-assesment/patient/${patientID}`
      );

      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
        setPainValue(response.data.response[0].painRating);
      }
    } catch (err) {
      console.error("Error fetching knee assessment:", err);
    }
  };

  useEffect(() => {
    getShoulderAssessment();
  }, [patientID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("/shoulder-assesment/new", {
        patientID,
        painRating: parseInt(painValue),
        assessmentDate: formData.assessmentDate,
        presentHistory: formData.presentHistory,
        pastHistory: formData.pastHistory,
        surgicalHistory: formData.surgicalHistory,
        painHistory: formData.painHistory,
        onset: formData.onset,
        duration: formData.duration,
        internalRotators: formData.internalRotators,
        externalRotators: formData.externalRotators,
        glenohumeralJoint: formData.glenohumeralJoint,
        acromioclavicularJoint: formData.acromioclavicularJoint,
        scapuloHumeralRhythm: formData.scapuloHumeralRhythm,
        dressing: formData.dressing,
        combing: formData.combing,
        washing: formData.washing,
        toileting: formData.toileting,
        eating: formData.eating,
        impingement: formData.impingement,
        instability: formData.instability,
        rotatorCuffPathology: formData.rotatorCuffPathology,
        stiffShoulder: formData.stiffShoulder,
      });

      toast.success("Shoulder form added successful!");
      getShoulderAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(
        `/shoulder-assesment/update/${formData.ItemId}`,
        {
          patientID: formData.patientID,
          painRating: parseInt(painValue),
          assessmentDate: formData.assessmentDate,
          presentHistory: formData.presentHistory,
          pastHistory: formData.pastHistory,
          surgicalHistory: formData.surgicalHistory,
          painHistory: formData.painHistory,
          onset: formData.onset,
          duration: formData.duration,
          internalRotators: formData.internalRotators,
          externalRotators: formData.externalRotators,
          glenohumeralJoint: formData.glenohumeralJoint,
          acromioclavicularJoint: formData.acromioclavicularJoint,
          scapuloHumeralRhythm: formData.scapuloHumeralRhythm,
          dressing: formData.dressing,
          combing: formData.combing,
          washing: formData.washing,
          toileting: formData.toileting,
          eating: formData.eating,
          impingement: formData.impingement,
          instability: formData.instability,
          rotatorCuffPathology: formData.rotatorCuffPathology,
          stiffShoulder: formData.stiffShoulder,
        }
      );

      toast.success("Shoulder form updated successful!");
      getShoulderAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleSelectChange = (name) => (selectedOptions) => {
    const updatedValue = Array.isArray(selectedOptions)
      ? selectedOptions.map((option) => option.value)
      : selectedOptions
      ? [selectedOptions.value]
      : [];

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));
  };

  return (
    <div className="container mx-auto p-4 text-lg">
      <div className="w-full rounded-md flex flex-col mb-4 mt-4">
        <div className="m-2">
          <label className="mb-1">
            Rate your Pain Scale (1 is least pain, 10 is most pain)
          </label>
        </div>
        <div className="flex flex-row max-lg:flex-wrap gap-2 items-center">
          <input
            type="range"
            id="pain-slider"
            min="1"
            max="10"
            value={painValue}
            onChange={handleSliderChange}
            className="w-full bg-gradient-to-r from-teal-500 via-teal-200 to-white border h-10 border-teal-500 rounded outline-none appearance-none cursor-pointer"
          />
          <div className="ml-4 flex items-center justify-center outline-none">
            <p className="text-2xl font-bold text-teal-500 border border-teal-500 rounded-full h-10 w-12 px-3 flex items-center justify-center">
              {painValue}
            </p>
          </div>

          <div className="mx-4">
            <input
              type="date"
              name="assessmentDate"
              value={formData.assessmentDate}
              onChange={handleChange}
              className="p-2 border bg-inputbg outline-none rounded"
              max={today}
            />
          </div>
        </div>
      </div>

      <form>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Section */}
          <div>
            <label className="block font-medium">Present History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="presentHistory"
              value={formData?.presentHistory}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Past History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="pastHistory"
              value={formData?.pastHistory}
              onChange={handleChange}
            />
          </div>
          <div>
            <div>
              <label className="block font-medium">Pain History</label>
              <input
                type="text"
                className="w-full p-2 border rounded bg-inputbg outline-none"
                name="painHistory"
                value={formData?.painHistory}
                onChange={handleChange}
              />
            </div>
          </div>
          <div>
            <label className="block font-medium">Surgical History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="surgicalHistory"
              value={formData?.surgicalHistory}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium">Onset</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="onset"
              value={formData?.onset}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Duration</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="duration"
              value={formData?.duration}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Internal Rotators</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="internalRotators"
              value={formData?.internalRotators}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">External Rotators</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="externalRotators"
              value={formData?.externalRotators}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Glenohumeral Joint</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="glenohumeralJoint"
              value={formData?.glenohumeralJoint}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Acromioclavicular Joint</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="acromioclavicularJoint"
              value={formData?.acromioclavicularJoint}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Scaputo Humeral Rhythm</label>
            <CreatableSelect
              name="scapuloHumeralRhythm"
              isMulti
              value={
                formData?.scapuloHumeralRhythm
                  ? formData.scapuloHumeralRhythm.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("scapuloHumeralRhythm")}
              options={[
                { value: "Absent", label: "Absent" },
                { value: "Normal", label: "Normal" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Dressing</label>
            <CreatableSelect
              name="dressing"
              isMulti
              value={
                formData?.dressing
                  ? formData.dressing.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("dressing")}
              options={[
                { value: "Difficult", label: "Difficult" },
                { value: "Unable", label: "Unable" },
                { value: "Normal", label: "Normal" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Combing</label>

            <CreatableSelect
              name="combing"
              isMulti
              value={
                formData?.combing
                  ? formData.combing.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("combing")}
              options={[
                { value: "Difficult", label: "Difficult" },
                { value: "Unable", label: "Unable" },
                { value: "Normal", label: "Normal" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Washing</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="washing"
              value={formData?.washing}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Toileting</label>
            <CreatableSelect
              name="toileting"
              isMulti
              value={
                formData?.toileting
                  ? formData.toileting.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("toileting")}
              options={[
                { value: "Difficult", label: "Difficult" },
                { value: "Unable", label: "Unable" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Eating</label>
            <CreatableSelect
              name="eating"
              isMulti
              value={
                formData?.eating
                  ? formData.eating.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("eating")}
              options={[
                { value: "Difficult", label: "Difficult" },
                { value: "Unable", label: "Unable" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Impingement</label>
            <CreatableSelect
              name="impingement"
              isMulti
              value={
                formData?.impingement
                  ? formData.impingement.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("impingement")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Nill", label: "Nill" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Instability</label>
            <CreatableSelect
              name="instability"
              isMulti
              value={
                formData?.instability
                  ? formData.instability.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("instability")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Nill", label: "Nill" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Rotator Cuff Pathology</label>
            <CreatableSelect
              name="rotatorCuffPathology"
              isMulti
              value={
                formData?.rotatorCuffPathology
                  ? formData.rotatorCuffPathology.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("rotatorCuffPathology")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Nill", label: "Nill" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Stiff Shoulder</label>
            <CreatableSelect
              name="stiffShoulder"
              isMulti
              value={
                formData?.stiffShoulder
                  ? formData.stiffShoulder.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("stiffShoulder")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Nill", label: "Nill" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
        </div>

        <div className="mt-6">
          {!formData?.ItemId ? (
            <button
              className="bg-teal-700 text-white px-4 py-2 rounded"
              type="submit"
              onClick={handleSubmit}
            >
              Add Assessment
            </button>
          ) : (
            <button
              className="bg-teal-700 text-white px-4 py-2 rounded"
              type="submit"
              onClick={handleEditSubmit}
            >
              Update Assessment
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ShoulderAssessmentForm;
