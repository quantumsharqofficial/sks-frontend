import React, { useEffect, useState } from "react";

import Axios from "../../../utils/Axios";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
const ParqForm = () => {
  const { id: patientID } = useParams();
  const navigate = useNavigate();
  const [itemId, setItemId] = useState("");

  const questions = [
    "Has your doctor ever said that you have a heart condition or high blood pressure?",
    "Do you feel pain in your chest at rest, during your daily activities of living, or when you do physical activity?",
    "Do you lose balance because of dizziness or have you lost consciousness in the last 12 months?",
    "Have you ever been diagnosed with another chronic medical condition (other than heart disease or high blood pressure)?",
    "Are you currently taking prescribed medications for a chronic medical condition?",
    "Do you currently have (or have had within the past 12 months) a bone, joint, or soft tissue problem that could be made worse by becoming more physically active?",
    "Has your doctor ever said that you should only do medically supervised physical activity?",
    "Participant declaration (to be signed)",
    "Do you have arthritis, osteoporosis, or back problems?",
    "Do you have difficulty controlling your condition with medications or other physician-prescribed therapies?",
    "Do you have joint problems causing pain, a recent fracture or fracture caused by osteoporosis or cancer, displaced vertebra, and/or spondylolysis/pars defect?",
    "Have you had steroid injections or taken steroid tablets regularly for more than 3 months?",
    "Do you currently have cancer of any kind?",
    "Does your cancer diagnosis include any of the following types: lung/bronchogenic, multiple myeloma, head, and/or neck?",
    "Are you currently receiving cancer therapy (such as chemotherapy or radiotherapy)?",
    "Do you have a heart or cardiovascular condition?",
    "Do you have difficulty controlling your condition with medications or other physician-prescribed therapies?",
    "Do you have an irregular heart beat that requires medical management?",
    "Do you have chronic heart failure?",
    "Do you have diagnosed coronary artery (cardiovascular) disease and have not participated in regular physical activity in the last 2 months?",
    "Do you have high blood pressure?",
    "Do you have difficulty controlling your high blood pressure with medications or other physician-prescribed therapies?",
    "Do you have a resting blood pressure equal to or greater than 160/90 mmHg with or without medication?",
    "Do you have any metabolic conditions such as Type 1 Diabetes, Type 2 Diabetes, or Pre-Diabetes?",
    "Do you often have difficulty controlling your blood sugar levels with foods, medications, or other physician-prescribed therapies?",
    "Do you often suffer from signs and symptoms of low blood sugar (hypoglycemia) following exercise and/or during activities of daily living?",
    "Do you have any signs or symptoms of diabetes complications such as heart or vascular disease and/or complications affecting your eyes, kidneys, or the sensation in your toes and feet?",
    "Do you have other metabolic conditions such as current pregnancy-related diabetes, chronic kidney disease, or liver problems?",
    "Are you planning to engage in unusually high (or vigorous) intensity exercise in the near future?",
    "Do you have any mental health problems or learning difficulties such as Alzheimer's, Dementia, Depression, Anxiety Disorder, Eating Disorder, Psychotic Disorder, Intellectual Disability, or Down Syndrome?",
    "Do you have difficulty controlling your mental health condition with medications or other physician-prescribed therapies?",
    "Do you have Down Syndrome and back problems affecting nerves or muscles?",
    "Do you have a respiratory disease such as Chronic Obstructive Pulmonary Disease, Asthma, or Pulmonary High Blood Pressure?",
    "Do you have difficulty controlling your respiratory condition with medications or other physician-prescribed therapies?",
    "Has your doctor ever said your blood oxygen level is low at rest or during exercise and/or that you require supplemental oxygen therapy?",
    "If asthmatic, do you currently have symptoms of chest tightness, wheezing, labored breathing, or a consistent cough?",
    "Has your doctor ever said you have high blood pressure in the blood vessels of your lungs?",
    "Do you have a Spinal Cord Injury, including Tetraplegia and Paraplegia?",
    "Do you have difficulty controlling your spinal cord injury condition with medications or other physician-prescribed therapies?",
    "Do you commonly exhibit low resting blood pressure significant enough to cause dizziness, light-headedness, and/or fainting?",
    "Has your physician indicated that you exhibit sudden bouts of high blood pressure (known as Autonomic Dysreflexia)?",
    "Have you had a Stroke, including Transient Ischemic Attack (TIA) or Cerebrovascular Event?",
    "Do you have difficulty controlling your stroke condition with medications or other physician-prescribed therapies?",
    "Do you have any impairment in walking or mobility?",
    "Have you experienced a stroke or impairment in nerves or muscles in the past 6 months?",
    "Do you have any other medical condition not listed above or do you have two or more medical conditions?",
    "Have you experienced a blackout, fainted, or lost consciousness as a result of a head injury within the last 12 months or had a diagnosed concussion within the last 12 months?",
    "Do you have a medical condition that is not listed (such as epilepsy, neurological conditions, kidney problems)?",
    "Do you currently live with two or more medical conditions?",
  ];

  const [formData, setFormData] = useState(
    questions.reduce((acc, _, index) => {
      acc[`question${index}`] = "no";
      return acc;
    }, {})
  );
  const today = new Date().toISOString().split("T")[0];
  const [assesmentDate, setAssesmentDate] = useState(today);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const getParqAssessment = async () => {
    try {
      const response = await Axios.get(`/parq-assesment/patient/${patientID}`);

      if (response.data.response && response.data.response.length > 0) {
        setFormData({
          question0: response.data.response[0].highBP,
          question1: response.data.response[0].chestPain,
          question2: response.data.response[0].loseBalance,
          question3: response.data.response[0].chronicMediCond,
          question4: response.data.response[0].presChronic,
          question5: response.data.response[0].activeProblem,
          question6: response.data.response[0].prescribedActivity,
          question7: response.data.response[0].participantDeclaration,
          question8: response.data.response[0].aobProblem,
          question9: response.data.response[0].noImprovement,
          question10: response.data.response[0].jointProblemPain,
          question11: response.data.response[0].steroidInjection,
          question12: response.data.response[0].cancer,
          question13: response.data.response[0].cancerDiagnosis,
          question14: response.data.response[0].cancerTherapy,
          question15: response.data.response[0].cardioCondition,
          question16: response.data.response[0].noImprovement2,
          question17: response.data.response[0].irregularHeartRate,
          question18: response.data.response[0].chronicHeartFailure,
          question19: response.data.response[0].coronaryArtery,
          question20: response.data.response[0].highBP2,
          question21: response.data.response[0].highBPNoImprovement,
          question22: response.data.response[0].restingBP,
          question23: response.data.response[0].metabolicCondition,
          question24: response.data.response[0].bloodSugarNoImprovement,
          question25: response.data.response[0].hypoglycemia,
          question26: response.data.response[0].diabeticComplication,
          question27: response.data.response[0].metabolicCondition2,
          question28: response.data.response[0].highIntensityExercise,
          question29: response.data.response[0].mentalHealthProblems,
          question30: response.data.response[0].mentalHealthNoImprovement,
          question31: response.data.response[0].downSyndrome,
          question32: response.data.response[0].respiratoryDisease,
          question33: response.data.response[0].respiratoryDiseaseNoImprovement,
          question34: response.data.response[0].bloodOxygen,
          question35: response.data.response[0].asthmatic,
          question36: response.data.response[0].highBPLungs,
          question37: response.data.response[0].spinalInjury,
          question38: response.data.response[0].spinalNoImprovement,
          question39: response.data.response[0].restingBP2,
          question40: response.data.response[0].autonomicDysreflexia,
          question41: response.data.response[0].cerebrovascularEvent,
          question42: response.data.response[0].strokeNoImprovement,
          question43: response.data.response[0].impairment,
          question44: response.data.response[0].impairment6Months,
          question45: response.data.response[0].extraMedicalCondition,
          question46: response.data.response[0].blackout,
          question47: response.data.response[0].notListedMediCondition,
          question48: response.data.response[0].twoMediCondition,
        });

        setItemId(response.data.response[0].ItemId);
      }
    } catch (error) {
      console.error("Error fetching patient data:", error);
    }
  };

  useEffect(() => {
    getParqAssessment();
  }, [patientID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("/parq-assesment/new", {
        patientID: patientID,
        assesmentDate: assesmentDate,
        highBP: formData.question0,
        chestPain: formData.question1,
        loseBalance: formData.question2,
        chronicMediCond: formData.question3,
        presChronic: formData.question4,
        activeProblem: formData.question5,
        prescribedActivity: formData.question6,
        participantDeclaration: formData.question7,
        aobProblem: formData.question8,
        noImprovement: formData.question9,
        jointProblemPain: formData.question10,
        steroidInjection: formData.question11,
        cancer: formData.question12,
        cancerDiagnosis: formData.question13,
        cancerTherapy: formData.question14,
        cardioCondition: formData.question15,
        noImprovement2: formData.question16,
        irregularHeartRate: formData.question17,
        chronicHeartFailure: formData.question18,
        coronaryArtery: formData.question19,
        highBP2: formData.question20,
        highBPNoImprovement: formData.question21,
        restingBP: formData.question22,
        metabolicCondition: formData.question23,
        bloodSugarNoImprovement: formData.question24,
        hypoglycemia: formData.question25,
        diabeticComplication: formData.question26,
        metabolicCondition2: formData.question27,
        highIntensityExercise: formData.question28,
        mentalHealthProblems: formData.question29,
        mentalHealthNoImprovement: formData.question30,
        downSyndrome: formData.question31,
        respiratoryDisease: formData.question32,
        respiratoryDiseaseNoImprovement: formData.question33,
        bloodOxygen: formData.question34,
        asthmatic: formData.question35,
        highBPLungs: formData.question36,
        spinalInjury: formData.question37,
        spinalNoImprovement: formData.question38,
        restingBP2: formData.question39,
        autonomicDysreflexia: formData.question40,
        cerebrovascularEvent: formData.question41,
        strokeNoImprovement: formData.question42,
        impairment: formData.question43,
        impairment6Months: formData.question44,
        extraMedicalCondition: formData.question45,
        blackout: formData.question46,
        notListedMediCondition: formData.question47,
        twoMediCondition: formData.question48,
      });
      toast.success("Parq form added successful!");
      getParqAssessment();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDate = (e) => {
    setAssesmentDate(e.value);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(`/parq-assesment/update/${itemId}`, {
        patientID: patientID,
        assesmentDate: assesmentDate,
        highBP: formData.question0,
        chestPain: formData.question1,
        loseBalance: formData.question2,
        chronicMediCond: formData.question3,
        presChronic: formData.question4,
        activeProblem: formData.question5,
        prescribedActivity: formData.question6,
        participantDeclaration: formData.question7,
        aobProblem: formData.question8,
        noImprovement: formData.question9,
        jointProblemPain: formData.question10,
        steroidInjection: formData.question11,
        cancer: formData.question12,
        cancerDiagnosis: formData.question13,
        cancerTherapy: formData.question14,
        cardioCondition: formData.question15,
        noImprovement2: formData.question16,
        irregularHeartRate: formData.question17,
        chronicHeartFailure: formData.question18,
        coronaryArtery: formData.question19,
        highBP2: formData.question20,
        highBPNoImprovement: formData.question21,
        restingBP: formData.question22,
        metabolicCondition: formData.question23,
        bloodSugarNoImprovement: formData.question24,
        hypoglycemia: formData.question25,
        diabeticComplication: formData.question26,
        metabolicCondition2: formData.question27,
        highIntensityExercise: formData.question28,
        mentalHealthProblems: formData.question29,
        mentalHealthNoImprovement: formData.question30,
        downSyndrome: formData.question31,
        respiratoryDisease: formData.question32,
        respiratoryDiseaseNoImprovement: formData.question33,
        bloodOxygen: formData.question34,
        asthmatic: formData.question35,
        highBPLungs: formData.question36,
        spinalInjury: formData.question37,
        spinalNoImprovement: formData.question38,
        restingBP2: formData.question39,
        autonomicDysreflexia: formData.question40,
        cerebrovascularEvent: formData.question41,
        strokeNoImprovement: formData.question42,
        impairment: formData.question43,
        impairment6Months: formData.question44,
        extraMedicalCondition: formData.question45,
        blackout: formData.question46,
        notListedMediCondition: formData.question47,
        twoMediCondition: formData.question48,
      });
      toast.success("Parq form updated successful!");
      getParqAssessment();
      navigate(-1);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-lg">
      <div className="p-6 w-11/12 mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mx-1 w-1/2 mb-2">
            <label className="block font-medium">Date of Assessment</label>
            <input
              type="date"
              name="assesmentDate"
              value={assesmentDate}
              onChange={handleDate}
              className="w-full p-2 border bg-inputbg outline-none rounded"
              max={today}
            />
          </div>
          {questions.map((question, index) => (
            <div key={index} className="mb-4">
              <label
                className="block text-gray-700 font-bold mb-2"
                htmlFor={`question${index}`}
              >
                {question}
              </label>
              <select
                id={`question${index}`}
                name={`question${index}`}
                value={formData[`question${index}`]}
                onChange={handleChange}
                className="p-2 border bg-inputbg outline-none rounded w-full"
              >
                <option value="no">NO</option>
                <option value="yes">YES</option>
              </select>
            </div>
          ))}

          {!itemId ? (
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
        </form>
      </div>
    </div>
  );
};

export default ParqForm;
