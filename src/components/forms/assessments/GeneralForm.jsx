import React, { useEffect, useState } from "react";
import Axios from "../../../utils/Axios";

//import { Toast } from "primereact/toast";
import { toast } from "react-hot-toast";
import CreatableSelect from "react-select/creatable";
import { Icon } from "@iconify/react";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

const GeneralForm = ({ patientID, generalAssesment }) => {
  const [patientData, setPatientData] = useState([]);
  const [painValue, setPainValue] = useState(5);
  const [listeningField, setListeningField] = useState(null);
  const today = new Date().toISOString().split("T")[0];
  //const toast = useRef(null);
  const initialDataform = {
    patientID,
    reasonForRefference: "",
    assesmentDate: new Date().toISOString().split("T")[0],
    RefferedBy: "",
    bp: "",
    temp: "",
    spo2: "",
    rr: "",
    otherVitals: "",
    subAssesmentPast: "",
    subAssesmentPresent: "",
    medicalKCO: [],
    personal: [],
    morningStiffness: [],
    duration: [],
    painAsses: [],
    irritability: [],
    bones: [],
    ligaments: [],
    muscle: [],
    arterioles: [],
    visceral: [],
    neural: [],
    painRating: 5,
    bodyBuilt: [],
    posture: [],
    cervical: [],
    lumbarSpine: [],
    scapula: [],
    oedema: [],
    muscleWasting: [],
    attitudeLimb: [],
    onPalpation: [],
    limbLength: [],
    gait: [],
    romMotorExam: "",
    endFeel: [],
    grading: "",
    dermatomes: "",
    dtr: "",
    jointPlayMovements: "",
    functionalQuest: "",
    deformity: "",
    resitedIsometric: "",
    specialTestName: "",
    ruledOutInStructure: "",
    Translational: "",
    Range: "",
    Articular: "",
    Myofacial: "",
    pd: "",
    Problem: "",
    ListOfComplaint: "",
    ClinicalSolution: "",
    Parameter: "",
    momentDiagram: "",
    Others: "",
  };
  const [formData, setFormData] = useState(initialDataform);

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

  const fetchPatientData = async () => {
    try {
      const response = await Axios.get(`/patient/get-patient-id/${patientID}`);
      setPatientData([response.data.response]);
      setPainValue(response.data.response[0].painRating);
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
  };

  const fetchGeneralAssesment = async () => {
    try {
      const response = await Axios.get(`/general/patient/${patientID}`);
      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
      }
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
  };

  useEffect(() => {
    fetchPatientData();
    fetchGeneralAssesment();

    return () => {};
  }, [patientID]);

  const handleUpdateGeneralForm = async (e) => {
    e.preventDefault();

    try {
      const response = await Axios.post("/general/new", {
        patientID: formData.patientID,
        painRating: parseInt(painValue),
        reasonForRefference: formData.reasonForRefference,
        assesmentDate: formData.assesmentDate,
        RefferedBy: formData.RefferedBy,
        bp: formData.bp,
        temp: formData.temp,
        spo2: formData.spo2,
        rr: formData.rr,
        otherVitals: formData.otherVitals,
        subAssesmentPast: formData.subAssesmentPast,
        subAssesmentPresent: formData.subAssesmentPresent,
        medicalKCO: formData.medicalKCO,
        personal: formData.personal,
        morningStiffness: formData.morningStiffness,
        duration: formData.duration,
        painAsses: formData.painAsses,
        irritability: formData.irritability,
        bones: formData.bones,
        ligaments: formData.ligaments,
        muscle: formData.muscle,
        arterioles: formData.arterioles,
        visceral: formData.visceral,
        neural: formData.neural,

        bodyBuilt: formData.bodyBuilt,
        posture: formData.posture,
        cervical: formData.cervical,
        lumbarSpine: formData.lumbarSpine,
        scapula: formData.scapula,
        oedema: formData.oedema,
        muscleWasting: formData.muscleWasting,
        attitudeLimb: formData.attitudeLimb,
        onPalpation: formData.onPalpation,
        limbLength: formData.limbLength,
        gait: formData.gait,
        romMotorExam: formData.romMotorExam,
        endFeel: formData.endFeel,
        grading: formData.grading,
        dermatomes: formData.dermatomes,
        dtr: formData.dtr,
        jointPlayMovements: formData.jointPlayMovements,
        functionalQuest: formData.functionalQuest,
        deformity: formData.deformity,
        resitedIsometric: formData.resitedIsometric,
        specialTestName: formData.specialTestName,
        ruledOutInStructure: formData.ruledOutInStructure,
        Translational: formData.Translational,
        Range: formData.Range,
        Articular: formData.Articular,
        Myofacial: formData.Myofacial,
        pd: formData.pd,
        Problem: formData.Problem,
        ListOfComplaint: formData.ListOfComplaint,
        ClinicalSolution: formData.ClinicalSolution,
        Parameter: formData.Parameter,
        momentDiagram: formData.momentDiagram,
        Others: formData.Others,
      });
      toast.success("General form added successfully!");
      fetchGeneralAssesment();
    } catch (err) {
      console.log(err);
    }
  };
  const handleEditGeneralForm = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(`/general/update/${formData.ItemId}`, {
        patientID: formData.patientID,
        painRating: parseInt(painValue),
        reasonForRefference: formData.reasonForRefference,
        assesmentDate: formData.assesmentDate,
        RefferedBy: formData.RefferedBy,
        bp: formData.bp,
        temp: formData.temp,
        spo2: formData.spo2,
        rr: formData.rr,
        otherVitals: formData.otherVitals,
        subAssesmentPast: formData.subAssesmentPast,
        subAssesmentPresent: formData.subAssesmentPresent,
        medicalKCO: formData.medicalKCO,
        personal: formData.personal,
        morningStiffness: formData.morningStiffness,
        duration: formData.duration,
        painAsses: formData.painAsses,
        irritability: formData.irritability,
        bones: formData.bones,
        ligaments: formData.ligaments,
        muscle: formData.muscle,
        arterioles: formData.arterioles,
        visceral: formData.visceral,
        neural: formData.neural,

        bodyBuilt: formData.bodyBuilt,
        posture: formData.posture,
        cervical: formData.cervical,
        lumbarSpine: formData.lumbarSpine,
        scapula: formData.scapula,
        oedema: formData.oedema,
        muscleWasting: formData.muscleWasting,
        attitudeLimb: formData.attitudeLimb,
        onPalpation: formData.onPalpation,
        limbLength: formData.limbLength,
        gait: formData.gait,
        romMotorExam: formData.romMotorExam,
        endFeel: formData.endFeel,
        grading: formData.grading,
        dermatomes: formData.dermatomes,
        dtr: formData.dtr,
        jointPlayMovements: formData.jointPlayMovements,
        functionalQuest: formData.functionalQuest,
        deformity: formData.deformity,
        resitedIsometric: formData.resitedIsometric,
        specialTestName: formData.specialTestName,
        ruledOutInStructure: formData.ruledOutInStructure,
        Translational: formData.Translational,
        Range: formData.Range,
        Articular: formData.Articular,
        Myofacial: formData.Myofacial,
        pd: formData.pd,
        Problem: formData.Problem,
        ListOfComplaint: formData.ListOfComplaint,
        ClinicalSolution: formData.ClinicalSolution,
        Parameter: formData.Parameter,
        momentDiagram: formData.momentDiagram,
        Others: formData.Others,
      });
      toast.success("General form updated successful!");
      fetchGeneralAssesment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleVoiceInput = (field) => {
    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in this browser.");
      return;
    }

    // Stop if already listening
    if (listeningField === field && recognition) {
      recognition.stop();
      setListeningField(null);
      toast.info("Voice recognition stopped.");
      return;
    }

    // Stop any other ongoing recognition
    if (recognition && listeningField && listeningField !== field) {
      recognition.stop();
    }

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListeningField(field);
    toast.success("Listening... Speak now 🎤");
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFormData((prev) => ({
        ...prev,
        [field]: prev[field] ? `${prev[field]} ${transcript}` : transcript,
      }));
    };

    recognition.onerror = () => {
      toast.error("Voice input failed. Please try again.");
      setListeningField(null);
    };

    recognition.onend = () => {
      setListeningField(null);
    };
  };

  const getMicButtonClass = (field) => {
    const isListening = listeningField === field;
    return `
    p-2 rounded-full ml-2 transition-all duration-200
    ${
      isListening
        ? "bg-red-500 text-white animate-pulse"
        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
    }
  `;
  };

  return (
    <div className="p-2">
      <form onSubmit={handleUpdateGeneralForm} className="text-lg">
        {patientData.map((data, index) => {
          return (
            <div className="p-2 md:p-2" key={index}>
              <div className="flex flex-col gap-4 mb-4 mt-2 text-lg">
                <div className="w-full flex flex-row max-lg:flex-wrap gap-5">
                  <div className="w-full">
                    <label className="block font-medium">
                      Reason for Reference
                    </label>
                    <input
                      type="text"
                      name="reasonForRefference"
                      value={formData.reasonForRefference}
                      onChange={handleInputChange}
                      className="border p-2 rounded outline-none w-full"
                      placeholder="Head concussion"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">
                      Date of Assessment
                    </label>
                    <input
                      type="date"
                      name="assesmentDate"
                      value={formData?.assesmentDate}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                      max={today}
                    />
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">Referred By</label>
                    <input
                      type="text"
                      name="RefferedBy"
                      value={formData.RefferedBy}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                </div>

                {/* Vital Signs */}
                <div className="flex">
                  <p className="font-medium">Vital Signs:</p>
                </div>
                <div className="flex flex-row flex-wrap gap-2 pl-2 w-full">
                  <div>
                    <label className="block font-medium">BP</label>
                    <input
                      type="text"
                      name="bp"
                      value={formData.bp}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                  <div>
                    <label className="block font-medium">Temp</label>
                    <input
                      type="text"
                      name="temp"
                      value={formData.temp}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                  <div>
                    <label className="block font-medium">SPO2</label>
                    <input
                      type="text"
                      name="spo2"
                      value={formData.spo2}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                  <div>
                    <label className="block font-medium">RR</label>
                    <input
                      type="text"
                      name="rr"
                      value={formData.rr}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                  <div>
                    <label className="block font-medium">Other Vitals</label>
                    <input
                      type="text"
                      name="otherVitals"
                      value={formData.otherVitals}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-row max-lg:flex-wrap">
                <div className="w-full">
                  <label className="block font-medium">
                    Subjective Assessment (PAST)
                  </label>
                  <div className="flex items-center">
                    <textarea
                      name="subAssesmentPast"
                      value={formData.subAssesmentPast}
                      onChange={handleInputChange}
                      placeholder={
                        listeningField === "subAssesmentPast"
                          ? "🎤 Listening..."
                          : ""
                      }
                      className={`w-[95%] border p-2 rounded bg-inputbg outline-none ${
                        listeningField === "subAssesmentPast"
                          ? "border-red-400"
                          : "border-gray-300"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleVoiceInput("subAssesmentPast")}
                      className={getMicButtonClass("subAssesmentPast")}
                    >
                      🎤
                    </button>
                  </div>
                </div>

                <div className="w-full">
                  <label className="block font-medium">
                    Subjective Assessment (Present)
                  </label>
                  <div className="flex items-center">
                    <textarea
                      name="subAssesmentPresent"
                      value={formData.subAssesmentPresent}
                      onChange={handleInputChange}
                      placeholder={
                        listeningField === "subAssesmentPresent"
                          ? "🎤 Listening..."
                          : ""
                      }
                      className={`w-full border p-2 rounded bg-inputbg outline-none ${
                        listeningField === "subAssesmentPresent"
                          ? "border-red-400"
                          : "border-gray-300"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => handleVoiceInput("subAssesmentPresent")}
                      className={getMicButtonClass("subAssesmentPresent")}
                    >
                      🎤
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-medium">Medical K/C/O</label>
                <CreatableSelect
                  isMulti
                  name="medicalKCO"
                  value={
                    Array.isArray(formData.medicalKCO)
                      ? formData.medicalKCO.map((item) => ({
                          value: item,
                          label: item,
                        }))
                      : []
                  }
                  placeholder="Select"
                  onChange={handleSelectChange("medicalKCO")}
                  options={[
                    { value: "DM", label: "DM" },
                    { value: "HT", label: "HT" },
                    { value: "CAD", label: "CAD" },
                    { value: "Thyroid", label: "Thyroid" },
                    { value: "IHD", label: "IHD" },
                    { value: "Osteo", label: "Osteo" },
                    { value: "Hyst", label: "Hyst" },
                    { value: "choles", label: "Choles" },
                    { value: "cabg", label: "CABG" },
                    { value: "ca", label: "CA" },
                    { value: "nill", label: "NILL" },
                    { value: "normal", label: "Normal" },
                  ]}
                  className="w-full border p-2 rounded bg-inputbg outline-none"
                />
              </div>

              <div className="flex flex-row max-lg:flex-wrap mt-3 gap-4 justify-between">
                <div className="w-full">
                  <label className="block font-medium">Personal</label>
                  <CreatableSelect
                    isMulti
                    name="personal"
                    value={
                      formData.personal
                        ? formData.personal.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("personal")}
                    options={[
                      { value: "Married", label: "Married" },
                      { value: "Smoker", label: "Smoker" },
                      { value: "Alcoholic", label: "Alcoholic" },
                      { value: "Nill", label: "Nill" },
                      { value: "Normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Morning Stiffness</label>
                  <CreatableSelect
                    isMulti
                    name="morningStiffness"
                    value={
                      formData.morningStiffness
                        ? formData.morningStiffness.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("morningStiffness")}
                    options={[
                      { value: "yes", label: "Yes" },
                      { value: "no", label: "No" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Duration</label>

                  <CreatableSelect
                    isMulti
                    name="duration"
                    value={
                      formData.duration
                        ? formData.duration.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("duration")}
                    options={[
                      { value: "Months", label: "Months" },
                      { value: "Years", label: "Years" },
                      { value: "Weeks", label: "Weeks" },
                      { value: "Nill", label: "Nill" },
                      { value: "Normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-row max-lg:flex-wrap gap-2 mt-2">
                <div className="w-full">
                  <label className=" font-medium">Pain Assessment</label>
                  <CreatableSelect
                    isMulti
                    name="painAsses"
                    value={
                      formData.painAsses
                        ? formData.painAsses.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("painAsses")}
                    options={[
                      { value: "traumatic", label: "Traumatic" },
                      { value: "gradual", label: "Gradual" },
                      { value: "insidous", label: "Insidous" },
                      { value: "acute", label: "Acute" },
                      { value: "sub-acute", label: "Sub-acute" },
                      { value: "chronic", label: "Chronic" },
                      { value: "chronicEpisodal", label: "Chronic episodal" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className=" font-medium">Irritability</label>

                  <CreatableSelect
                    isMulti
                    name="irritability"
                    value={
                      formData.irritability
                        ? formData.irritability.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("irritability")}
                    options={[
                      { value: "continuous", label: "Continuous" },
                      { value: "intermittent", label: "Intermittent" },
                      {
                        value: "sleepDisturbance",
                        label: "Sleep Disturbance",
                      },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <p className="font-semibold">Nature</p>
              </div>

              <div className="flex flex-row max-lg:flex-wrap gap-3">
                <div className="w-full">
                  <label className="block font-medium">Bones</label>
                  <CreatableSelect
                    isMulti
                    name="bones"
                    value={
                      formData.bones
                        ? formData.bones.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("bones")}
                    options={[
                      { value: "deep", label: "Deep" },
                      { value: "nagging", label: "Nagging" },
                      { value: "dull", label: "Dull" },
                      { value: "boring", label: "Boring" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">
                    Ligament/Tendon/Cap
                  </label>
                  <CreatableSelect
                    isMulti
                    name="ligaments"
                    value={
                      formData.ligaments
                        ? formData.ligaments.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("ligaments")}
                    options={[
                      { value: "sharp", label: "Sharp" },
                      { value: "stabbing", label: "Stabbing" },
                      { value: "pricking", label: "Pricking" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Muscle</label>

                  <CreatableSelect
                    isMulti
                    name="muscle"
                    value={
                      formData.muscle
                        ? formData.muscle.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("muscle")}
                    options={[
                      { value: "cramping", label: "Cramping" },
                      { value: "aching", label: "Aching" },
                      { value: "throbbing", label: "Throbbing" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-row max-lg:flex-wrap gap-3">
                <div className="w-full">
                  <label className="block font-medium">Arterioles</label>
                  <CreatableSelect
                    isMulti
                    name="arterioles"
                    value={
                      formData.arterioles
                        ? formData.arterioles.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("arterioles")}
                    options={[
                      { value: "Diffuse", label: "Diffuse" },
                      { value: "cramping", label: "Cramping" },
                      { value: "burning", label: "Burning" },
                      { value: "throbbing", label: "Throbbing" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Visceral</label>
                  <CreatableSelect
                    isMulti
                    name="visceral"
                    value={
                      formData.visceral
                        ? formData.visceral.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("visceral")}
                    options={[
                      { value: "referred", label: "Referred" },
                      { value: "jumping", label: "Jumping" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Neural</label>
                  <CreatableSelect
                    isMulti
                    name="neural"
                    value={
                      formData.neural
                        ? formData.neural.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("neural")}
                    options={[
                      { value: "sharp", label: "Sharp" },
                      { value: "lightning", label: "Lightning" },
                      { value: "threading", label: "Threading" },
                      { value: "shooting", label: "Shooting" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col  mt-4">
                <label className="block font-medium mb-2">
                  Rate your Pain Scale (1 is least pain, 10 is most pain)
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={painValue}
                  onChange={(e) => setPainValue(e.target.value)}
                  className="custom-range"
                />
                <span className="text-center font-medium">{painValue}</span>
              </div>

              <div>
                <p className="font-semibold mb-2">On Observation</p>
              </div>
              <div>
                <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                  <div className="w-full">
                    <label className="block font-medium">Body Built</label>
                    <CreatableSelect
                      isMulti
                      name="bodyBuilt"
                      value={
                        formData.bodyBuilt
                          ? formData.bodyBuilt.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("bodyBuilt")}
                      options={[
                        { value: "ectomorph", label: "Ectomorph" },
                        { value: "mesomorph", label: "Mesomorph" },
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                        { value: "endomorphic", label: "Endomorphic" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">Posture</label>

                    <CreatableSelect
                      isMulti
                      name="posture"
                      value={
                        formData.posture
                          ? formData.posture.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("posture")}
                      options={[
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">Cervical</label>
                    <CreatableSelect
                      isMulti
                      name="cervical"
                      value={
                        formData.cervical
                          ? formData.cervical.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("cervical")}
                      options={[
                        { value: "fhp", label: "FHP" },
                        { value: "Chinpoke", label: "Chin Poke" },
                        { value: "Flatneck", label: "Flat Neck" },
                        {
                          value: "midCervical",
                          label: "Mid Cervical Hinge (C4-C5)",
                        },
                        { value: "dowager", label: "Dowager's" },
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                <div className="w-full">
                  <label className="block font-medium">Lumbar Spine</label>
                  <CreatableSelect
                    isMulti
                    name="lumbarSpine"
                    value={
                      formData.lumbarSpine
                        ? formData.lumbarSpine.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("lumbarSpine")}
                    options={[
                      { value: "kyphosis", label: "Kyphosis" },
                      { value: "scoliosis", label: "Scoliosis" },
                      { value: "swayBack", label: "Sway Back" },
                      { value: "hyperLordosis", label: "Hyper Lordosis" },
                      { value: "flatBack", label: "Flat Back" },
                      { value: "lordosis", label: "Lordosis" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Scapula</label>
                  <CreatableSelect
                    isMulti
                    name="scapula"
                    value={
                      formData.scapula
                        ? formData.scapula.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("scapula")}
                    options={[
                      { value: "elevatedTipped", label: "Elevated Tipped" },
                      {
                        value: "Downward Rotated",
                        label: "Downward Rotated",
                      },
                      { value: "InferiorTipped", label: "Inferior Tipped" },
                      { value: "Winging", label: "Winging" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Oedema</label>
                  <CreatableSelect
                    isMulti
                    name="oedema"
                    value={
                      formData.oedema
                        ? formData.oedema.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("oedema")}
                    options={[
                      { value: "Pitting", label: "Pitting" },
                      { value: "Non-pitting", label: "Non-pitting" },
                      { value: "Skin Changes", label: "Skin Changes" },
                      { value: "Temperature", label: "Temperature" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-row max-lg:flex-wrap gap-3">
                <div className="w-full">
                  <label className="block font-medium">Muscle Wasting</label>
                  <CreatableSelect
                    isMulti
                    name="muscleWasting"
                    value={
                      Array.isArray(formData?.muscleWasting)
                        ? formData.muscleWasting.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("muscleWasting")}
                    options={[
                      { value: "yes", label: "Yes" },
                      { value: "no", label: "No" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">Attitude of Limb</label>
                  <CreatableSelect
                    isMulti
                    name="attitudeLimb"
                    value={
                      Array.isArray(formData.attitudeLimb)
                        ? formData.attitudeLimb.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("attitudeLimb")}
                    options={[
                      { value: "wound", label: "Wound" },
                      { value: "scars", label: "Scars" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
                <div className="w-full">
                  <label className="block font-medium">On Palpation</label>

                  <CreatableSelect
                    isMulti
                    name="onPalpation"
                    value={
                      Array.isArray(formData.onPalpation)
                        ? formData.onPalpation.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    onChange={handleSelectChange("onPalpation")}
                    options={[
                      { value: "warmth", label: "Warmth" },
                      { value: "crepitus", label: "Crepitus" },
                      { value: "nodules", label: "Nodules" },
                      { value: "spasm", label: "Spasm" },
                      { value: "nill", label: "Nill" },
                      { value: "normal", label: "Normal" },
                    ]}
                    className="w-full border p-2 rounded bg-inputbg outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="font-semibold mt-2">On Examination</p>
              </div>
              <div className="">
                <div className="flex flex-row max-lg:flex-wrap gap-3">
                  <div className="w-full">
                    <label className="block font-medium">Limb Length</label>
                    <CreatableSelect
                      isMulti
                      name="limbLength"
                      value={
                        Array.isArray(formData.limbLength)
                          ? formData.limbLength.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("limbLength")}
                      options={[
                        { value: "true", label: "True" },
                        { value: "apparent", label: "Apparent" },
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">Gait</label>

                    <CreatableSelect
                      isMulti
                      name="gait"
                      value={
                        Array.isArray(formData.gait)
                          ? formData.gait.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("gait")}
                      options={[
                        { value: "trendelenburg", label: "Trendelenburg" },
                        { value: "Antalgic", label: "Antalgic" },
                        { value: "Lurching", label: "Lurching" },
                        { value: "Waddling", label: "Waddling" },
                        { value: "Others", label: "Others" },
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-row max-lg:flex-wrap gap-3">
                  <div className="w-full">
                    <label className="block font-medium">
                      ROM & Motor Examination
                    </label>
                    <textarea
                      name="romMotorExam"
                      value={formData.romMotorExam}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                      placeholder="Enter like this: (ROM,R,L,RL,POWER),(ROM,R,L,RL,POWER)"
                    ></textarea>
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">End Feel</label>
                    <CreatableSelect
                      name="endFeel"
                      isMulti
                      value={
                        Array.isArray(formData.endFeel)
                          ? formData.endFeel.map((item) => ({
                              value: item,
                              label: item,
                            }))
                          : []
                      }
                      onChange={handleSelectChange("endFeel")}
                      options={[
                        { value: "BonyHard", label: "Bony/Hard" },
                        { value: "Soft Tissue", label: "Soft Tissue" },
                        { value: "Firm", label: "Firm" },
                        { value: "Empty", label: "Empty" },
                        { value: "nill", label: "Nill" },
                        { value: "normal", label: "Normal" },
                      ]}
                      className="w-full border p-2 rounded bg-inputbg outline-none"
                    />
                  </div>
                </div>

                <div>
                  <p className="font-semibold">Sensory Examination</p>
                </div>
                <div className="">
                  <div className="flex flex-row max-lg:flex-wrap gap-3">
                    <div className="w-full">
                      <label className="block font-medium">Grading</label>
                      <select
                        name="grading"
                        value={formData.grading}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none "
                      >
                        <option value="">Select...</option>
                        <option value="s0">S0</option>
                        <option value="s1">S1</option>
                        <option value="s2">S2</option>
                        <option value="s3">S3+</option>
                        <option value="s4">S4</option>
                      </select>
                    </div>
                    <div className="w-full">
                      <label className="block font-medium">Dermatomes</label>
                      <input
                        type="text"
                        name="dermatomes"
                        value={formData.dermatomes}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none  "
                      />
                    </div>
                  </div>

                  <div className="flex flex-row max-lg:flex-wrap gap-3">
                    <div className="w-full">
                      <label className="block font-medium">DTR</label>
                      <select
                        name="dtr"
                        value={formData.dtr}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none "
                      >
                        <option value="">Select...</option>
                        <option value="0+">0+</option>
                        <option value="1+">1+</option>
                        <option value="2+">2+</option>
                        <option value="3+">3+</option>
                        <option value="4+">4+</option>
                        <option value="5+">5+</option>
                      </select>
                    </div>
                    <div className="w-full">
                      <label className="block font-medium">
                        Joint Play Movements
                      </label>
                      <input
                        type="text"
                        name="jointPlayMovements"
                        value={formData.jointPlayMovements}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none"
                      />
                    </div>
                  </div>
                  <div className="w-full">
                    <label className="block font-medium">
                      Functional Questionnaires
                    </label>
                    <textarea
                      name="functionalQuest"
                      value={formData.functionalQuest}
                      onChange={handleInputChange}
                      className="w-full border p-2 rounded bg-inputbg outline-none "
                      placeholder="Enter like this: (Scale Used,SCORE,D/O/A,D/Q/A,SCORE),(Scale Used,SCORE,D/O/A,D/Q/A,SCORE)"
                    ></textarea>
                  </div>

                  <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                    <div className="w-full">
                      <label className="block font-medium">Deformity</label>
                      <input
                        type="text"
                        name="deformity"
                        value={formData.deformity}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none "
                      />
                    </div>
                    <div className="w-full">
                      <label className="block font-medium">
                        Resisted Isometric
                      </label>
                      <input
                        type="text"
                        name="resitedIsometric"
                        value={formData.resitedIsometric}
                        onChange={handleInputChange}
                        className="w-full border p-2 rounded bg-inputbg outline-none "
                      />
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold">Special Test</p>
                    <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                      <div className="w-full">
                        <label className="block font-medium">
                          Name Of Test{" "}
                        </label>
                        <input
                          name="specialTestName"
                          value={formData.specialTestName}
                          onChange={handleInputChange}
                          className="w-full border p-2 rounded bg-inputbg outline-none "
                          placeholder="Enter tests separated by comma"
                        />
                      </div>
                      <div className="w-full">
                        <label className="block font-medium">
                          Ruled Out/In Structure
                        </label>
                        <input
                          name="ruledOutInStructure"
                          value={formData.ruledOutInStructure}
                          onChange={handleInputChange}
                          className="w-full border p-2 rounded bg-inputbg outline-none "
                          placeholder="Enter tests separated by comma"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold">
                      Restriction & Compensation IA:
                    </p>
                    <div>
                      {" "}
                      <p className="font-semibold">UCM</p>
                      <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                        <div className="w-full">
                          <label className="block font-medium">
                            Translational
                          </label>
                          <input
                            name="Translational"
                            value={formData.Translational}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none "
                            placeholder="Enter tests separated by comma"
                          />
                        </div>
                        <div className="w-full">
                          <label className="block font-medium">Range</label>
                          <input
                            name="Range"
                            value={formData.Range}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none "
                            placeholder="Enter tests separated by comma"
                          />
                        </div>
                      </div>
                    </div>
                    <div>
                      {" "}
                      <p className="font-semibold">Restriction</p>
                      <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                        <div className="w-full">
                          <label className="block font-medium">Articular</label>
                          <input
                            name="Articular"
                            value={formData.Articular}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none "
                            placeholder="Enter tests separated by comma"
                          />
                        </div>
                        <div className="w-full">
                          <label className="block font-medium">Myofacial</label>
                          <input
                            name="Myofacial"
                            value={formData.Myofacial}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none "
                            placeholder="Enter tests separated by comma"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                    <div className="w-full">
                      <p>MOVEMENT DIAGRAM</p>
                      <div className="flex items-center gap-5">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            onChange={handleInputChange}
                            name="momentDiagram"
                            value="left"
                            id="left"
                            checked={formData.momentDiagram === "left"}
                            className="form-radio h-4 w-4 text-blue-500"
                          />
                          <label
                            htmlFor="left"
                            className="text-gray-700 font-medium"
                          >
                            Left
                          </label>
                        </div>
                        <Icon
                          icon="mdi:christmas-star"
                          width="24"
                          height="24"
                          size={50}
                          className="text-sky-500"
                        />

                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            onChange={handleInputChange}
                            name="momentDiagram"
                            value="right"
                            id="right"
                            checked={formData.momentDiagram === "right"}
                            className="form-radio h-4 w-4 text-blue-500"
                          />
                          <label
                            htmlFor="right"
                            className="text-gray-700 font-medium"
                          >
                            Right
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="w-full">
                      <div className="w-full">
                        <div className="flex">
                          <label className="font-medium">P/D: </label>
                          <p>
                            {
                              <Icon
                                icon="mdi:triangle-outline"
                                width="24"
                                height="24"
                              />
                            }
                          </p>
                        </div>
                        <input
                          name="pd"
                          value={formData.pd}
                          onChange={handleInputChange}
                          className="w-full border p-2 rounded bg-inputbg outline-none "
                          placeholder=""
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="text-black font-semibold text-xl ">Plan</p>
                    <div className="flex flex-row max-lg:flex-wrap gap-3 mb-2">
                      <div className="w-full">
                        <label className="block font-medium">Problem</label>
                        <div className="flex items-center">
                          <input
                            name="Problem"
                            value={formData.Problem}
                            onChange={handleInputChange}
                            placeholder={
                              listeningField === "Problem"
                                ? "🎤 Listening..."
                                : "Enter plan, if multiple separate by comma"
                            }
                            className={`w-full border p-2 rounded bg-inputbg outline-none ${
                              listeningField === "Problem"
                                ? "border-red-400"
                                : "border-gray-300"
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => handleVoiceInput("Problem")}
                            className={getMicButtonClass("Problem")}
                          >
                            🎤
                          </button>
                        </div>
                      </div>

                      <div className="w-full">
                        <label className="block font-medium">
                          List Of Complaint
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            name="ListOfComplaint"
                            value={formData.ListOfComplaint}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none"
                            placeholder={
                              listeningField === "ListOfComplaint"
                                ? "🎤 Listening..."
                                : "Enter plan, if multiple separate by comma"
                            }
                          />
                          <button
                            type="button"
                            onClick={() => handleVoiceInput("ListOfComplaint")}
                            className={`p-2 rounded ${
                              listeningField === "ListOfComplaint"
                                ? "bg-red-200"
                                : "bg-gray-200"
                            } hover:bg-gray-300`}
                            title="Voice input"
                          >
                            🎤
                          </button>
                        </div>
                      </div>

                      <div className="w-full">
                        <label className="block font-medium">
                          Clinical Solution
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            name="ClinicalSolution"
                            value={formData.ClinicalSolution}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none"
                            placeholder={
                              listeningField === "ClinicalSolution"
                                ? "🎤 Listening..."
                                : "Enter plan, if multiple separate by comma"
                            }
                          />
                          <button
                            type="button"
                            onClick={() => handleVoiceInput("ClinicalSolution")}
                            className={`p-2 rounded ${
                              listeningField === "ClinicalSolution"
                                ? "bg-red-200"
                                : "bg-gray-200"
                            } hover:bg-gray-300`}
                            title="Voice input"
                          >
                            🎤
                          </button>
                        </div>
                      </div>

                      <div className="w-full">
                        <label className="block font-medium">Parameter</label>
                        <div className="flex items-center gap-2">
                          <input
                            name="Parameter"
                            value={formData.Parameter}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none"
                            placeholder={
                              listeningField === "Parameter"
                                ? "🎤 Listening..."
                                : "Enter plan, if multiple separate by comma"
                            }
                          />
                          <button
                            type="button"
                            onClick={() => handleVoiceInput("Parameter")}
                            className={`p-2 rounded ${
                              listeningField === "Parameter"
                                ? "bg-red-200"
                                : "bg-gray-200"
                            } hover:bg-gray-300`}
                            title="Voice input"
                          >
                            🎤
                          </button>
                        </div>
                      </div>
                      <div className="w-full">
                        <label className="block font-medium">Others</label>
                        <div className="flex items-center gap-2">
                          <input
                            name="Others"
                            value={formData.Others}
                            onChange={handleInputChange}
                            className="w-full border p-2 rounded bg-inputbg outline-none"
                            placeholder={
                              listeningField === "Others"
                                ? "🎤 Listening..."
                                : "Enter plan, if multiple separate by comma"
                            }
                          />
                          <button
                            type="button"
                            onClick={() => handleVoiceInput("Others")}
                            className={`p-2 rounded ${
                              listeningField === "Others"
                                ? "bg-red-200"
                                : "bg-gray-200"
                            } hover:bg-gray-300`}
                            title="Voice input"
                          >
                            🎤
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {!formData?.ItemId ? (
                  <button
                    className="bg-teal-700 text-white px-4 py-2 rounded-md mt-4"
                    type="submit"
                    onClick={handleUpdateGeneralForm}
                  >
                    Add General
                    {/* Add General Assessment */}
                  </button>
                ) : (
                  <button
                    className="bg-teal-700 text-white px-4 py-2 rounded-md mt-4"
                    type="submit"
                    onClick={handleEditGeneralForm}
                  >
                    Update General
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </form>
    </div>
  );
};

export default GeneralForm;
