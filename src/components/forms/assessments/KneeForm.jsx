import React, { useEffect, useRef, useState } from "react";
import Axios from "../../../utils/Axios";

import CreatableSelect from "react-select/creatable";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const KneeForm = ({ patientID, generalAssesment }) => {
  const [patientData, setPatientData] = useState([]);
  //const toast = useRef(null);
  const [painValue, setPainValue] = useState(5);

  const initialDataform = {
    patientID,
    pastHistory: "",
    surgicalHistory: "",
    assesmentDate: new Date().toISOString().split("T")[0],
    painHistory: "",
    onSet: "",
    duration: "",
    aggravatingFactor: "",
    relievingFactor: "",
    radiatingPain: "",
    VAS: "",
    onObservation: [],
    bodyBuilt: [],
    posture: "",
    gait: [],
    swelling: [],
    inflammation: [],
    deformity: [],
    valgusKnee: [],
    varusKnee: [],
    onPalpation: [],
    tenderness: "",
    warmth: "",
    onExamination: "",
    flexorsRight: "",
    flexorsLeft: "",
    extensorsRight: "",
    extensorsLeft: "",
    ROMflexorRight: "",
    ROMflexorLeft: "",
    ROMextensorsRight: "",
    ROMextensorsLeft: "",
    stairClimbingFA: [],
    cyclingFA: [],
    walkingFA: [],
    othersFA: [],
    squatingFA: [],
    varusST: [],
    acqST: [],
    kneeBendST: [],
    kneeWallST: [],
    patellaST: [],
    kneeFlexingST: [],
    limbLengthDiscrepancy: [],
    footAngulations: "",
    medialDeviation: "",
    lateralDeviation: "",
    abductorsTightness: [],
    bandTightness: [],
    xRay: "",
    MRI: "",
    CTScan: "",
    investigationOthers: "",
    diagnosis: "",
  };
  const [formData, setFormData] = useState();

  const today = new Date().toISOString().split("T")[0];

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

  const fetchPatientData = async () => {
    try {
      const response = await Axios.get(`/patient/get-patient-id/${patientID}`);
      setPatientData([response.data]);
      setPainValue(response.data.response[0].painRating);
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
  };

  const getKneeAssessment = async () => {
    try {
      const response = await Axios.get(`/knee/patient/${patientID}`);

      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
      }
    } catch (err) {
      console.error("Error fetching knee assessment:", err);
    }
  };

  useEffect(() => {
    getKneeAssessment();
    fetchPatientData();
  }, [patientID]);

  const handleUpdateKneeForm = async () => {
    try {
      const response = await Axios.post("/knee/new", {
        patientID,
        painRating: parseInt(painValue),
        assesmentDate: formData.assesmentDate,
        pastHistory: formData.pastHistory,
        surgicalHistory: formData.surgicalHistory,
        painHistory: formData.painHistory,
        onSet: formData.onSet,
        duration: formData.duration,
        aggravatingFactor: formData.aggravatingFactor,
        relievingFactor: formData.relievingFactor,
        radiatingPain: formData.radiatingPain,
        VAS: formData.VAS,
        onObservation: formData.onObservation,
        bodyBuilt: formData.bodyBuilt,
        posture: formData.posture,
        gait: formData.gait,
        swelling: formData.swelling,
        inflammation: formData.inflammation,
        deformity: formData.deformity,
        valgusKnee: formData.valgusKnee,
        varusKnee: formData.varusKnee,
        onPalpation: formData.onPalpation,
        tenderness: formData.tenderness,
        warmth: formData.warmth,
        onExamination: formData.onExamination,
        flexorsRight: formData.flexorsRight,
        flexorsLeft: formData.flexorsLeft,
        extensorsRight: formData.extensorsRight,
        extensorsLeft: formData.extensorsLeft,
        ROMflexorRight: formData.ROMflexorRight,
        ROMflexorLeft: formData.ROMflexorLeft,
        ROMextensorsRight: formData.ROMextensorsRight,
        ROMextensorsLeft: formData.ROMextensorsLeft,
        stairClimbingFA: formData.stairClimbingFA,
        cyclingFA: formData.cyclingFA,
        walkingFA: formData.walkingFA,
        othersFA: formData.othersFA,
        squatingFA: formData.squatingFA,
        varusST: formData.varusST,
        acqST: formData.acqST,
        kneeBendST: formData.kneeBendST,
        kneeWallST: formData.kneeWallST,
        patellaST: formData.patellaST,
        kneeFlexingST: formData.kneeFlexingST,
        limbLengthDiscrepancy: formData.limbLengthDiscrepancy,
        footAngulations: formData.footAngulations,
        medialDeviation: formData.medialDeviation,
        lateralDeviation: formData.lateralDeviation,
        abductorsTightness: formData.abductorsTightness,
        bandTightness: formData.bandTightness,
        xRay: formData.xRay,
        MRI: formData.MRI,
        CTScan: formData.CTScan,
        investigationOthers: formData.investigationOthers,
        diagnosis: formData.diagnosis,
      });
      toast.success("Knee form added successful!");
      getKneeAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditKneeForm = async () => {
    try {
      const response = await Axios.patch(`/knee/update/${formData.ItemId}`, {
        patientID,
        painRating: parseInt(painValue),
        assesmentDate: formData.assesmentDate,
        pastHistory: formData.pastHistory,
        surgicalHistory: formData.surgicalHistory,
        painHistory: formData.painHistory,
        onSet: formData.onSet,
        duration: formData.duration,
        aggravatingFactor: formData.aggravatingFactor,
        relievingFactor: formData.relievingFactor,
        radiatingPain: formData.radiatingPain,
        VAS: formData.VAS,
        onObservation: formData.onObservation,
        bodyBuilt: formData.bodyBuilt,
        posture: formData.posture,
        gait: formData.gait,
        swelling: formData.swelling,
        inflammation: formData.inflammation,
        deformity: formData.deformity,
        valgusKnee: formData.valgusKnee,
        varusKnee: formData.varusKnee,
        onPalpation: formData.onPalpation,
        tenderness: formData.tenderness,
        warmth: formData.warmth,
        onExamination: formData.onExamination,
        flexorsRight: formData.flexorsRight,
        flexorsLeft: formData.flexorsLeft,
        extensorsRight: formData.extensorsRight,
        extensorsLeft: formData.extensorsLeft,
        ROMflexorRight: formData.ROMflexorRight,
        ROMflexorLeft: formData.ROMflexorLeft,
        ROMextensorsRight: formData.ROMextensorsRight,
        ROMextensorsLeft: formData.ROMextensorsLeft,
        stairClimbingFA: formData.stairClimbingFA,
        cyclingFA: formData.cyclingFA,
        walkingFA: formData.walkingFA,
        othersFA: formData.othersFA,
        squatingFA: formData.squatingFA,
        varusST: formData.varusST,
        acqST: formData.acqST,
        kneeBendST: formData.kneeBendST,
        kneeWallST: formData.kneeWallST,
        patellaST: formData.patellaST,
        kneeFlexingST: formData.kneeFlexingST,
        limbLengthDiscrepancy: formData.limbLengthDiscrepancy,
        footAngulations: formData.footAngulations,
        medialDeviation: formData.medialDeviation,
        lateralDeviation: formData.lateralDeviation,
        abductorsTightness: formData.abductorsTightness,
        bandTightness: formData.bandTightness,
        xRay: formData.xRay,
        MRI: formData.MRI,
        CTScan: formData.CTScan,
        investigationOthers: formData.investigationOthers,
        diagnosis: formData.diagnosis,
      });
      // console.log(response);
      toast.success("Knee form update successfully!");
      getKneeAssessment();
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
    <div className="text-lg">
      {patientData.map((data, index) => {
        return (
          <div className="p-2 md:p-3" key={index}>
            <div className="w-full rounded-md flex flex-col mb-4 mt-4">
              <div className="mb-2">
                <label className="mb-1">
                  Rate your Pain Scale (1 is least pain, 10 is most pain)
                </label>
              </div>
              <div className="flex items-center">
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
              </div>

              <div className="mt-4 w-fit">
                <input
                  type="date"
                  name="assesmentDate"
                  value={formData?.assesmentDate}
                  defaultValue={today}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded bg-inputbg outline-none"
                  max={today}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Past History</label>
                  <input
                    type="text"
                    name="pastHistory"
                    value={formData?.pastHistory}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Surgical History</label>
                  <input
                    type="text"
                    name="surgicalHistory"
                    value={formData?.surgicalHistory}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Pain History</label>
                  <input
                    type="text"
                    name="painHistory"
                    value={formData?.painHistory}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Onset</label>
                  <input
                    type="text"
                    name="onSet"
                    value={formData?.onSet}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData?.duration}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">
                    Aggravating factor
                  </label>
                  <input
                    type="text"
                    name="aggravatingFactor"
                    value={formData?.aggravatingFactor}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Relieving Factor</label>
                  <input
                    type="text"
                    name="relievingFactor"
                    value={formData?.relievingFactor}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Radiating Pain</label>
                  <input
                    type="text"
                    name="radiatingPain"
                    value={formData?.radiatingPain}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">VAS</label>
                  <input
                    type="text"
                    name="VAS"
                    value={formData?.VAS}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">On Observation</label>
                  <CreatableSelect
                    isMulti
                    name="onObservation"
                    value={
                      formData?.onObservation
                        ? formData.onObservation.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("onObservation")}
                    options={[
                      { value: "swelling", label: "Swelling" },
                      { value: "deformity", label: "Deformity" },
                      { value: "edematous", label: "Edematous" },
                      { value: "colom", label: "Colom" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Body Built</label>

                  <CreatableSelect
                    name="bodyBuilt"
                    isMulti
                    value={
                      formData?.bodyBuilt
                        ? formData.bodyBuilt.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("bodyBuilt")}
                    options={[
                      { value: "mesomorphic", label: "Mesomorphic" },
                      { value: "endomorphic", label: "Endomorphic" },
                      { value: "ectomorphic", label: "Ectomorphic" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Posture</label>
                  <input
                    type="text"
                    name="posture"
                    value={formData?.posture}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Inflammation</label>
                  <CreatableSelect
                    isMulti
                    name="inflammation"
                    value={
                      formData?.inflammation
                        ? formData.inflammation.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("inflammation")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Deformity</label>

                  <CreatableSelect
                    isMulti
                    name="deformity"
                    value={
                      formData?.deformity
                        ? formData.deformity.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("deformity")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Valgus Knee</label>

                  <CreatableSelect
                    isMulti
                    name="valgusKnee"
                    value={
                      formData?.valgusKnee
                        ? formData.valgusKnee.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("valgusKnee")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Varus Knee</label>
                  <CreatableSelect
                    isMulti
                    name="varusKnee"
                    value={
                      formData?.varusKnee
                        ? formData.varusKnee.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("varusKnee")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">On palpation</label>
                  <CreatableSelect
                    isMulti
                    name="onPalpation"
                    value={
                      formData?.onPalpation
                        ? formData.onPalpation.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("onPalpation")}
                    options={[
                      { value: "pain", label: "Pain" },
                      { value: "tenderness", label: "Tenderness" },
                      { value: "warmth", label: "Warmth" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Swelling</label>

                  <CreatableSelect
                    isMulti
                    name="swelling"
                    value={
                      formData?.swelling
                        ? formData.swelling.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("swelling")}
                    options={[
                      { value: "around the joint", label: "Around the Joint" },
                      { value: "medical aspect", label: "Medial Aspect" },
                      { value: "lateral aspect", label: "Lateral Aspect" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="w-full">
                  <label className="block font-medium">Tenderness</label>
                  <input
                    type="text"
                    name="tenderness"
                    value={formData?.tenderness}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Warmth</label>
                  <input
                    type="text"
                    name="warmth"
                    value={formData?.warmth}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-row max-lg:flex-wrap justify-between gap-4">
              <div className="w-full">
                <label className="block font-medium">On Examination</label>
                <input
                  type="text"
                  name="onExamination"
                  value={formData?.onExamination}
                  onChange={handleInputChange}
                  className="w-full border p-2 rounded bg-inputbg outline-none"
                />
              </div>
              <div className="w-full">
                <label className="block font-medium">Gait</label>
                <CreatableSelect
                  isMulti
                  name="gait"
                  value={
                    formData?.gait
                      ? formData.gait.map((item) => ({
                          value: item,
                          label: item,
                        }))
                      : []
                  }
                  onChange={handleSelectChange("gait")}
                  options={[
                    { value: "antalgic", label: "Antalgic" },
                    { value: "waddling", label: "Waddling" },
                    { value: "trendelenburg", label: "Trendelenburg" },
                    { value: "normal", label: "Normal" },
                  ]}
                  className="w-full border p-2 rounded bg-inputbg outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-4">
              <div className="grid grid-cols-3 max-lg:flex max-lg:flex-col gap-5 mb-4 px-2">
                <div className="flex flex-col">
                  <label className="block font-medium">
                    Muscle Power - Flexors(Right)
                  </label>
                  <input
                    type="text"
                    value={formData?.flexorsRight}
                    onChange={handleInputChange}
                    name="flexorsRight"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium">Flexors (Left)</label>
                  <input
                    type="text"
                    value={formData?.flexorsLeft}
                    onChange={handleInputChange}
                    name="flexorsLeft"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium">Extensors (Right)</label>
                  <input
                    type="text"
                    value={formData?.extensorsRight}
                    onChange={handleInputChange}
                    name="extensorsRight"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium">Extensors (Left)</label>
                  <input
                    type="text"
                    value={formData?.extensorsLeft}
                    onChange={handleInputChange}
                    name="extensorsLeft"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium">
                    Range of Motion - Flexion (Right)
                  </label>
                  <input
                    type="text"
                    value={formData?.ROMflexorRight}
                    onChange={handleInputChange}
                    name="ROMflexorRight"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium ">Flexion (Left)</label>
                  <input
                    type="text"
                    value={formData?.ROMflexorLeft}
                    onChange={handleInputChange}
                    name="ROMflexorLeft"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium ">
                    Range of Motion - Extension (Right)
                  </label>
                  <input
                    type="text"
                    value={formData?.ROMextensorsRight}
                    onChange={handleInputChange}
                    name="ROMextensorsRight"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="block font-medium ">Extension (Left)</label>
                  <input
                    type="text"
                    value={formData?.ROMextensorsLeft}
                    onChange={handleInputChange}
                    name="ROMextensorsLeft"
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-row max-xl:flex-wrap w-full justify-evenly gap-4">
                <div className="w-full flex flex-row flex-wrap gap-4">
                  <div className="flex flex-col w-full">
                    <label className="block font-medium whitespace-nowrap">
                      Functional Assessment-Stair Climbing
                    </label>

                    <CreatableSelect
                      isMulti
                      name="stairClimbingFA"
                      value={
                        formData?.stairClimbingFA
                          ? formData.stairClimbingFA.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("stairClimbingFA")}
                      options={[
                        { value: "difficult", label: "Difficult" },
                        { value: "painful", label: "Painful" },
                        { value: "unable", label: "Unable" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <label className="block font-medium whitespace-nowrap">
                      Functional Assessment-Cycling
                    </label>

                    <CreatableSelect
                      isMulti
                      name="cyclingFA"
                      value={
                        formData?.cyclingFA
                          ? formData.cyclingFA.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("cyclingFA")}
                      options={[
                        { value: "difficult", label: "Difficult" },
                        { value: "painful", label: "Painful" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                </div>
                <div className="w-full flex flex-row flex-wrap gap-4">
                  <div className="flex flex-col w-full">
                    <label className="block font-medium whitespace-nowrap">
                      Functional Assessment-Walking
                    </label>
                    <CreatableSelect
                      isMulti
                      name="walkingFA"
                      value={
                        formData?.walkingFA
                          ? formData.walkingFA.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("walkingFA")}
                      options={[
                        { value: "difficult", label: "Difficult" },
                        { value: "painful", label: "Painful" },
                        { value: "unable", label: "Unable" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <label className="block font-medium whitespace-nowrap">
                      Functional Assessment-Others
                    </label>
                    <CreatableSelect
                      isMulti
                      name="othersFA"
                      value={
                        formData?.othersFA
                          ? formData.othersFA.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("othersFA")}
                      options={[
                        { value: "difficult", label: "Difficult" },
                        { value: "painful", label: "Painful" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full">
              <label className="block font-medium whitespace-nowrap">
                Functional Assessment-Squatting
              </label>
              <CreatableSelect
                isMulti
                name="squatingFA"
                value={
                  formData?.squatingFA
                    ? formData.squatingFA.map((item) => ({
                        value: item,
                        label: item,
                      }))
                    : []
                }
                onChange={handleSelectChange("squatingFA")}
                options={[
                  { value: "difficult", label: "Difficult" },
                  { value: "painful", label: "Painful" },
                  { value: "unable", label: "Unable" },
                ]}
                className="w-full border p-2 rounded bg-inputbg outline-none"
              />
            </div>

            <div className="flex flex-row flex-wrap gap-4 mb-3">
              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap mt-4">
                    Special Test - varus Test
                  </label>
                  <CreatableSelect
                    isMulti
                    name="varusST"
                    value={
                      formData?.varusST
                        ? formData.varusST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("varusST")}
                    options={[
                      { value: "positive", label: "Positive" },
                      { value: "negative", label: "Negative" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap mt-4">
                    Special Test - ACQ Test
                  </label>
                  <CreatableSelect
                    isMulti
                    name="acqST"
                    value={
                      formData?.acqST
                        ? formData.acqST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("acqST")}
                    options={[
                      { value: "+ve", label: "+ve" },
                      { value: "-ve", label: "-ve" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Special Test - small knee band
                  </label>
                  <CreatableSelect
                    isMulti
                    name="kneeBendST"
                    value={
                      formData?.kneeBendST
                        ? formData.kneeBendST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("kneeBendST")}
                    options={[
                      { value: "+ve", label: "+ve" },
                      { value: "-ve", label: "-ve" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Special Test - knee to wall
                  </label>
                  <CreatableSelect
                    isMulti
                    name="kneeWallST"
                    value={
                      formData?.kneeWallST
                        ? formData.kneeWallST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("kneeWallST")}
                    options={[
                      { value: "+ve", label: "+ve" },
                      { value: "-ve", label: "-ve" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Special Test - Patella Tap
                  </label>
                  <CreatableSelect
                    isMulti
                    name="patellaST"
                    value={
                      formData?.patellaST
                        ? formData.patellaST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("patellaST")}
                    options={[
                      { value: "+ve", label: "+ve" },
                      { value: "-ve", label: "-ve" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>
                <div className="flex flex-col w-full ">
                  <label className="block font-medium whitespace-nowrap">
                    Test Special Test - Prone Lying Knee Flexing Test
                  </label>
                  <CreatableSelect
                    isMulti
                    name="kneeFlexingST"
                    value={
                      formData?.kneeFlexingST
                        ? formData.kneeFlexingST.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("kneeFlexingST")}
                    options={[
                      { value: "+ve", label: "+ve" },
                      { value: "-ve", label: "-ve" },
                      { value: "N/A", label: "N/A" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Limb Length Discrepancy
                  </label>

                  <CreatableSelect
                    isMulti
                    name="limbLengthDiscrepancy"
                    value={
                      formData?.limbLengthDiscrepancy
                        ? formData.limbLengthDiscrepancy.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("limbLengthDiscrepancy")}
                    options={[
                      { value: "true length", label: "True length" },
                      { value: "apparent length", label: "Apparent length" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Foot Angulations
                  </label>
                  <input
                    type="text"
                    name="footAngulations"
                    value={formData?.footAngulations}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Adductor Tightness
                  </label>

                  <CreatableSelect
                    isMulti
                    name="abductorsTightness"
                    value={
                      formData?.abductorsTightness
                        ? formData.abductorsTightness.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("abductorsTightness")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>

                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    IT Band Tightness
                  </label>

                  <CreatableSelect
                    isMulti
                    name="bandTightness"
                    value={
                      formData?.bandTightness
                        ? formData.bandTightness.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("bandTightness")}
                    options={[
                      { value: "present", label: "Present" },
                      { value: "absent", label: "Absent" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                    placeholder="Select options"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Medial Deviation
                  </label>
                  <input
                    type="text"
                    name="medialDeviation"
                    value={formData?.medialDeviation}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Lateral Deviation
                  </label>
                  <input
                    type="text"
                    name="lateralDeviation"
                    value={formData?.lateralDeviation}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5 mt-4">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Investigation - X-ray
                  </label>
                  <input
                    type="text"
                    name="xRay"
                    value={formData?.xRay}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Investigation - MRI
                  </label>
                  <input
                    type="text"
                    name="MRI"
                    value={formData?.MRI}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Investigation - CT Scan
                  </label>
                  <input
                    type="text"
                    name="CTScan"
                    value={formData?.CTScan}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Investigation - Others
                  </label>
                  <input
                    type="text"
                    name="investigationOthers"
                    value={formData?.investigationOthers}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="block font-medium whitespace-nowrap">
                    Diagnosis
                  </label>
                  <input
                    type="text"
                    name="diagnosis"
                    value={formData?.diagnosis}
                    onChange={handleInputChange}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6">
              {!formData?.ItemId ? (
                <button
                  className="bg-teal-700 text-white px-4 py-2 rounded text-lg"
                  type="submit"
                  onClick={handleUpdateKneeForm}
                >
                  Add Assessment
                </button>
              ) : (
                <button
                  className="bg-teal-700 text-white px-4 py-2 rounded text-lg"
                  type="submit"
                  onClick={handleEditKneeForm}
                >
                  Update Assessment
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KneeForm;
