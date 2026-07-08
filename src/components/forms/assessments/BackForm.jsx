import React, { useEffect, useRef, useState } from "react";

import Axios from "../../../utils/Axios";
//import { Toast } from "primereact/toast";
import { toast } from "react-hot-toast";
import CreatableSelect from "react-select/creatable";

const BackAssessmentForm = ({ patientID, generalAssesment }) => {
  const [painValue, setPainValue] = useState("5");

  const today = new Date().toISOString().split("T")[0];
  //const toast = useRef(null);
  const initialDataform = {
    patientID,
    assesmentDate: new Date().toISOString().split("T")[0],
    recentHistory: "",
    painHistory: "",
    surgicalHistory: "",
    onsetDuration: "",
    aggravatingFactor: "",
    relievingFactor: "",
    radiatingPain: "",
    built: [],
    posture: "",
    gait: "",
    inflammationSwelling: [],
    muscleWasting: "",
    compensatoryMovements: "",
    alignments: "",
    swelling: [],
    tendernessWarmth: "",
    forwardBend: "",
    bendingNormal: "",
    sideFlex: "",
    sideRotate: "",
    straightLegRaise: [],
    ehl: [],
    lltt: [],
    singleLimbRaise: [],
    psis: "",
    spinalRotate: "",
    rotation: "",
    leftMusclePower: "",
    rightMusclePower: "",
    fea: "",
    abductors: "",
    internalRotate: "",
    stairClimbing: [],
    cycling: [],
    walking: [],
    squatting: [],
    adl: [],
    investigation: "",
  };
  const [formData, setFormData] = useState(initialDataform);

  const handleSliderChange = (e) => {
    setPainValue(e.target.value);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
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

  const getBackAssessment = async () => {
    try {
      const response = await Axios.get(`/back/patient/${patientID}`);

      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
        setPainValue(response.data.response[0].painRating);
      }
    } catch (err) {
      console.error("Error fetching knee assessment:", err);
    }
  };

  useEffect(() => {
    getBackAssessment();
  }, [patientID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("/back/new", {
        patientID: formData.patientID,
        painRating: parseInt(painValue),
        assesmentDate: formData.assesmentDate,
        recentHistory: formData.recentHistory,
        painHistory: formData.painHistory,
        surgicalHistory: formData.surgicalHistory,
        onsetDuration: formData.onsetDuration,
        aggravatingFactor: formData.aggravatingFactor,
        relievingFactor: formData.relievingFactor,
        radiatingPain: formData.radiatingPain,
        built: formData.built,
        posture: formData.posture,
        gait: formData.gait,
        inflammationSwelling: formData.inflammationSwelling,
        muscleWasting: formData.muscleWasting,
        compensatoryMovements: formData.compensatoryMovements,
        alignments: formData.alignments,
        swelling: formData.swelling,
        tendernessWarmth: formData.tendernessWarmth,
        forwardBend: formData.forwardBend,
        bendingNormal: formData.bendingNormal,
        sideFlex: formData.sideFlex,
        sideRotate: formData.sideRotate,
        straightLegRaise: formData.straightLegRaise,
        ehl: formData.ehl,
        lltt: formData.lltt,
        singleLimbRaise: formData.singleLimbRaise,
        psis: formData.psis,
        spinalRotate: formData.spinalRotate,
        rotation: formData.rotation,
        leftMusclePower: formData.leftMusclePower,
        rightMusclePower: formData.rightMusclePower,
        fea: formData.fea,
        abductors: formData.abductors,
        internalRotate: formData.internalRotate,
        stairClimbing: formData.stairClimbing,
        cycling: formData.cycling,
        walking: formData.walking,
        squatting: formData.squatting,
        adl: formData.adl,
        investigation: formData.investigation,
      });

      toast.success("Back form added successful!");
      getBackAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(`/back/update/${formData.ItemId}`, {
        patientID: formData.patientID,
        painRating: parseInt(painValue),
        assesmentDate: formData.assesmentDate,
        recentHistory: formData.recentHistory,
        painHistory: formData.painHistory,
        surgicalHistory: formData.surgicalHistory,
        onsetDuration: formData.onsetDuration,
        aggravatingFactor: formData.aggravatingFactor,
        relievingFactor: formData.relievingFactor,
        radiatingPain: formData.radiatingPain,
        built: formData.built,
        posture: formData.posture,
        gait: formData.gait,
        inflammationSwelling: formData.inflammationSwelling,
        muscleWasting: formData.muscleWasting,
        compensatoryMovements: formData.compensatoryMovements,
        alignments: formData.alignments,
        swelling: formData.swelling,
        tendernessWarmth: formData.tendernessWarmth,
        forwardBend: formData.forwardBend,
        bendingNormal: formData.bendingNormal,
        sideFlex: formData.sideFlex,
        sideRotate: formData.sideRotate,
        straightLegRaise: formData.straightLegRaise,
        ehl: formData.ehl,
        lltt: formData.lltt,
        singleLimbRaise: formData.singleLimbRaise,
        psis: formData.psis,
        spinalRotate: formData.spinalRotate,
        rotation: formData.rotation,
        leftMusclePower: formData.leftMusclePower,
        rightMusclePower: formData.rightMusclePower,
        fea: formData.fea,
        abductors: formData.abductors,
        internalRotate: formData.internalRotate,
        stairClimbing: formData.stairClimbing,
        cycling: formData.cycling,
        walking: formData.walking,
        squatting: formData.squatting,
        adl: formData.adl,
        investigation: formData.investigation,
      });

      toast.success("Back form updated successfully!");
      getBackAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mx-auto p-4 text-lg">

      <div className="w-full rounded-md flex flex-col mb-4">
        <div className="mb-2 mt-4">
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

          <div className="w-full ml-4">
            <label className="block font-medium">Date of Assessment</label>
            <input
              type="date"
              name="assesmentDate"
              value={formData?.assesmentDate}
              onChange={handleInputChange}
              className="w-full border p-2 rounded bg-inputbg outline-none "
              max={today}
            />
          </div>
        </div>
      </div>

      <form>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Section */}
          <div>
            <label className="block font-medium">Recent History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="recentHistory"
              value={formData?.recentHistory}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Past History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="painHistory"
              value={formData?.painHistory}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Surgical History</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="surgicalHistory"
              value={formData?.surgicalHistory}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Onset Duration</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="onsetDuration"
              value={formData?.onsetDuration}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Aggravating Factor</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="aggravatingFactor"
              value={formData?.aggravatingFactor}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Relieving Factor</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="relievingFactor"
              value={formData?.relievingFactor}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Radiating Pain</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="radiatingPain"
              value={formData?.radiatingPain}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Built</label>
            <CreatableSelect
              isMulti
              name="built"
              value={
                Array.isArray(formData.built)
                  ? formData.built.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("built")}
              options={[
                { value: "Mesomorph", label: "Mesomorph" },
                { value: "Endomorph", label: "Endomorph" },
                { value: "Ectomorph", label: "Ectomorph" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select one or more"
            />
          </div>
          <div>
            <label className="block font-medium">Posture</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="posture"
              value={formData?.posture}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Gait</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="gait"
              value={formData?.gait}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Inflammation Swelling</label>
            <CreatableSelect
              isMulti
              name="inflammationSwelling"
              value={
                Array.isArray(formData.inflammationSwelling)
                  ? formData.inflammationSwelling.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("inflammationSwelling")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Absent", label: "Absent" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select one or more options"
            />
          </div>
          <div>
            <label className="block font-medium">Muscle Wasting</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="muscleWasting"
              value={formData?.muscleWasting}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Compensatory Movements</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="compensatoryMovements"
              value={formData?.compensatoryMovements}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Alignment</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="alignments"
              value={formData?.alignments}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Swelling</label>

            <CreatableSelect
              isMulti
              name="swelling"
              value={
                Array.isArray(formData.swelling)
                  ? formData.swelling.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("swelling")}
              options={[
                { value: "Present", label: "Present" },
                { value: "Absent", label: "Absent" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select one or more options"
            />
          </div>
          <div>
            <label className="block font-medium">Tenderness Warmth</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="tendernessWarmth"
              value={formData?.tendernessWarmth}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Forward Bending</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="forwardBend"
              value={formData?.forwardBend}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Bending to Normal Position Extension
            </label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="bendingNormal"
              value={formData?.bendingNormal}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Side Flexion</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="sideFlex"
              value={formData?.sideFlex}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Side Rotation</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="sideRotate"
              value={formData?.sideRotate}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Second Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div>
            <label className="block font-medium">Straight Leg Raise</label>

            <CreatableSelect
              name="straightLegRaise"
              isMulti
              value={
                Array.isArray(formData.straightLegRaise)
                  ? formData.straightLegRaise.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("straightLegRaise")}
              options={[
                { value: "Positive", label: "Positive" },
                { value: "Negative", label: "Negative" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">EHL</label>

            <CreatableSelect
              name="ehl"
              isMulti
              value={
                Array.isArray(formData.ehl)
                  ? formData.ehl.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("ehl")}
              options={[
                { value: "Positive", label: "Positive" },
                { value: "Negative", label: "Negative" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">LLTT</label>

            <CreatableSelect
              name="lltt"
              isMulti
              value={
                Array.isArray(formData.lltt)
                  ? formData.lltt.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("lltt")}
              options={[
                { value: "Positive", label: "Positive" },
                { value: "Negative", label: "Negative" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Single Limb Standing</label>

            <CreatableSelect
              name="singleLimbRaise"
              isMulti
              value={
                Array.isArray(formData.singleLimbRaise)
                  ? formData.singleLimbRaise.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("singleLimbRaise")}
              options={[
                { value: "Positive", label: "Positive" },
                { value: "Negative", label: "Negative" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">PSIS</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="psis"
              value={formData?.psis}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Spinal Rotation</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="spinalRotate"
              value={formData?.spinalRotate}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Rotation</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="rotation"
              value={formData?.rotation}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Left Muscle Power</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="leftMusclePower"
              value={formData?.leftMusclePower}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Right Muscle Power</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="rightMusclePower"
              value={formData?.rightMusclePower}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Flexers Extensors Abductors
            </label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="fea"
              value={formData?.fea}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Adductors</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="abductors"
              value={formData?.abductors}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Internal Rotators</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="internalRotate"
              value={formData?.internalRotate}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="block font-medium">Stair Climbing</label>
            <CreatableSelect
              name="stairClimbing"
              isMulti
              value={
                Array.isArray(formData.stairClimbing)
                  ? formData.stairClimbing.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("stairClimbing")}
              options={[
                { value: "Painful", label: "Painful" },
                { value: "Difficult", label: "Difficult" },
                { value: "N/A", label: "N/A" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Cycling</label>
            <CreatableSelect
              name="cycling"
              isMulti
              value={
                Array.isArray(formData.cycling)
                  ? formData.cycling.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("cycling")}
              options={[
                { value: "Painful", label: "Painful" },
                { value: "Difficult", label: "Difficult" },
                { value: "N/A", label: "N/A" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Walking</label>
            <CreatableSelect
              name="walking"
              isMulti
              value={
                Array.isArray(formData.walking)
                  ? formData.walking.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("walking")}
              options={[
                { value: "Painful", label: "Painful" },
                { value: "Difficult", label: "Difficult" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Squatting</label>
            <CreatableSelect
              name="squatting"
              isMulti
              value={
                Array.isArray(formData.squatting)
                  ? formData.squatting.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("squatting")}
              options={[
                { value: "Painful", label: "Painful" },
                { value: "Difficult", label: "Difficult" },
                { value: "Unable", label: "Unable" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">ADL</label>
            <CreatableSelect
              name="adl"
              isMulti
              value={
                Array.isArray(formData.adl)
                  ? formData.adl.map((item) => ({
                      value: item,
                      label: item,
                    }))
                  : []
              }
              onChange={handleSelectChange("adl")}
              options={[
                { value: "Normal", label: "Normal" },
                { value: "Dependent", label: "Dependent" },
                { value: "Partially Dependent", label: "Partially Dependent" },
              ]}
              className="w-full border p-2 rounded bg-inputbg outline-none"
              placeholder="Select..."
            />
          </div>
          <div>
            <label className="block font-medium">Investigation</label>
            <input
              type="text"
              className="w-full p-2 border rounded bg-inputbg outline-none"
              name="investigation"
              value={formData?.investigation}
              onChange={handleInputChange}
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

export default BackAssessmentForm;
