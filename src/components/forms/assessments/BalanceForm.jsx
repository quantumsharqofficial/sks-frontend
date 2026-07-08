import React, { useRef, useState, useEffect } from "react";

import Axios from "../../../utils/Axios";
import { toast } from "react-hot-toast";
const BalanceAssessmentForm = ({ patientID, generalAssesment }) => {
  const [painValue, setPainValue] = useState(5);

  const today = new Date().toISOString().split("T")[0];
  const initialDataform = {
    patientID: patientID,
    posture: "",
    gaitAnalysis: "",
    assessmentDate: new Date().toISOString().split("T")[0],
    tandemWalk: "",
    tandemWalkReverse: "",
    sitStand: "",
    forBackWalk: "",
    circleWalk: "",
    sideWalk: "",
    heelWalk: "",
    toeWalk: "",
    rombergSign: "",
    normalPosture: "",
    nPEO: "",
    pBEO: "",
    pFEO: "",
    pRLEO: "",
    pLREO: "",
    fTEO: "",
    withSupport: "",
    withoutSupport: "",
    abductionLFH: "",
    qudripodPosition: "",
    frenkelVarAngle: "",
    smallKneeBend: "",
    dPWB: "",
    ankleFoot: "",
    nystagmus: "",
    fingerToFinger: "",
    fingerToNose: "",
    fingerOpposition: "",
    pronation: "",
    massGrasp: "",
    handTapping: "",
    altHeelToKnee: "",
    feetTapping: "",
    drawCircleHand: "",
    drawCircleFoot: "",
  };
  const [formData, setFormData] = useState(initialDataform);

  const handleSliderChange = (e) => {
    setPainValue(e.target.value);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("/balance/new", {
        patientID,
        painRating: parseInt(painValue),
        assessmentDate: formData.assessmentDate,
        posture: formData.posture,
        gaitAnalysis: formData.gaitAnalysis,
        tandemWalk: formData.tandemWalk,
        tandemWalkReverse: formData.tandemWalkReverse,
        sitStand: formData.sitStand,
        forBackWalk: formData.forBackWalk,
        circleWalk: formData.circleWalk,
        sideWalk: formData.sideWalk,
        heelWalk: formData.heelWalk,
        toeWalk: formData.toeWalk,
        rombergSign: formData.rombergSign,
        normalPosture: formData.normalPosture,
        nPEO: formData.nPEO,
        pBEO: formData.pBEO,
        pFEO: formData.pFEO,
        pRLEO: formData.pRLEO,
        pLREO: formData.pLREO,
        fTEO: formData.fTEO,
        withSupport: formData.withSupport,
        withoutSupport: formData.withoutSupport,
        abductionLFH: formData.abductionLFH,
        qudripodPosition: formData.qudripodPosition,
        frenkelVarAngle: formData.frenkelVarAngle,
        smallKneeBend: formData.smallKneeBend,
        dPWB: formData.dPWB,
        ankleFoot: formData.ankleFoot,
        nystagmus: formData.nystagmus,
        fingerToFinger: formData.fingerToFinger,
        fingerToNose: formData.fingerToNose,
        fingerOpposition: formData.fingerOpposition,
        pronation: formData.pronation,
        massGrasp: formData.massGrasp,
        handTapping: formData.handTapping,
        altHeelToKnee: formData.altHeelToKnee,
        feetTapping: formData.feetTapping,
        drawCircleHand: formData.drawCircleHand,
        drawCircleFoot: formData.drawCircleFoot,
      });
      toast.success("Balance form added successfully!");
      getBalanceAssessment();
    } catch (err) {
      console.log(err);
      toast.error(err);
    }
    // console.log({ ...formData, painValue });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(`/balance/update/${formData.ItemId}`, {
        patientID,
        painRating: parseInt(painValue),
        assessmentDate: formData.assessmentDate,
        posture: formData.posture,
        gaitAnalysis: formData.gaitAnalysis,
        tandemWalk: formData.tandemWalk,
        tandemWalkReverse: formData.tandemWalkReverse,
        sitStand: formData.sitStand,
        forBackWalk: formData.forBackWalk,
        circleWalk: formData.circleWalk,
        sideWalk: formData.sideWalk,
        heelWalk: formData.heelWalk,
        toeWalk: formData.toeWalk,
        rombergSign: formData.rombergSign,
        normalPosture: formData.normalPosture,
        nPEO: formData.nPEO,
        pBEO: formData.pBEO,
        pFEO: formData.pFEO,
        pRLEO: formData.pRLEO,
        pLREO: formData.pLREO,
        fTEO: formData.fTEO,
        withSupport: formData.withSupport,
        withoutSupport: formData.withoutSupport,
        abductionLFH: formData.abductionLFH,
        qudripodPosition: formData.qudripodPosition,
        frenkelVarAngle: formData.frenkelVarAngle,
        smallKneeBend: formData.smallKneeBend,
        dPWB: formData.dPWB,
        ankleFoot: formData.ankleFoot,
        nystagmus: formData.nystagmus,
        fingerToFinger: formData.fingerToFinger,
        fingerToNose: formData.fingerToNose,
        fingerOpposition: formData.fingerOpposition,
        pronation: formData.pronation,
        massGrasp: formData.massGrasp,
        handTapping: formData.handTapping,
        altHeelToKnee: formData.altHeelToKnee,
        feetTapping: formData.feetTapping,
        drawCircleHand: formData.drawCircleHand,
        drawCircleFoot: formData.drawCircleFoot,
      });
      toast.success("Balance form updated successful!");
      getBalanceAssessment();
    } catch (err) {
      console.log(err);
    }
  };
  const getBalanceAssessment = async () => {
    try {
      const response = await Axios.get(`/balance/patient/${patientID}`);

      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
        setPainValue(response.data.response[0].painRating);
      }
    } catch (err) {
      console.error("Error fetching knee assessment:", err);
    }
  };

  useEffect(() => {
    getBalanceAssessment();

    return () => {};
  }, [patientID]);
  return (
    <div className="container mx-auto p-4">
      <div className="w-full rounded-md flex flex-col mb-4 mt-4 text-xl">
        <div className="mb-2">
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

      <form onSubmit={handleSubmit}>
        <div className="grid mt-3 grid-cols-1 md:grid-cols-2 gap-4 text-lg">
          {/* First Section */}
          <div>
            <label className="block font-medium">Posture</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="posture"
              value={formData?.posture}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Gait Analysis</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="gaitAnalysis"
              value={formData?.gaitAnalysis}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Tandem Walk</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="tandemWalk"
              value={formData?.tandemWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Tandem Walk in Reverse</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="tandemWalkReverse"
              value={formData?.tandemWalkReverse}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Sit to Stand Test</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="sitStand"
              value={formData?.sitStand}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Forward and Backward Walk
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="forBackWalk"
              value={formData?.forBackWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Circle Walk</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="circleWalk"
              value={formData?.circleWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Sideways Walk</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="sideWalk"
              value={formData?.sideWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Walking With Heel</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="heelWalk"
              value={formData?.heelWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Walking With Toes</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="toeWalk"
              value={formData?.toeWalk}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Romberg's Sign</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="rombergSign"
              value={formData?.rombergSign}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Normal Posture</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="normalPosture"
              value={formData?.normalPosture}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Normal Posture with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="nPEO"
              value={formData?.nPEO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Push Backwards with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="pBEO"
              value={formData?.pBEO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Push Forwards with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="pFEO"
              value={formData?.pFEO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Push Right to Left Sideways with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="pRLEO"
              value={formData?.pRLEO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Push Left to Right Sideways with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="pLREO"
              value={formData?.pLREO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Feet Together with Eyes Occluded
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="fTEO"
              value={formData?.fTEO}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">With Support</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="withSupport"
              value={formData?.withSupport}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Without Support</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="withoutSupport"
              value={formData?.withoutSupport}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Second Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-lg">
          <div>
            <label className="block font-medium">
              Look for Hip (Abduction)
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="abductionLFH"
              value={formData?.abductionLFH}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Standing Quadripod Position
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="qudripodPosition"
              value={formData?.qudripodPosition}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Frenkel's With Various Angles
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="frenkelVarAngle"
              value={formData?.frenkelVarAngle}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Single-Leg Small Knee Bend
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="smallKneeBend"
              value={formData?.smallKneeBend}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Dorsiflexion and Plantarflexion on Weight Bearing
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="dPWB"
              value={formData?.dPWB}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Ankle and Foot - Full Weight Bearing With Small Knee Bend
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="ankleFoot"
              value={formData?.ankleFoot}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Nystagmus</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="nystagmus"
              value={formData?.nystagmus}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Finger to Finger (Speed Gradually Increased)
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="fingerToFinger"
              value={formData?.fingerToFinger}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Finger to Nose (Speed Gradually Increased)
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="fingerToNose"
              value={formData?.fingerToNose}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Finger Opposition (Speed Gradually Increased)
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="fingerOpposition"
              value={formData?.fingerOpposition}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Pronation / Supination</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="pronation"
              value={formData?.pronation}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Mass Grasp</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="massGrasp"
              value={formData?.massGrasp}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Hand Tapping</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="handTapping"
              value={formData?.handTapping}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Alternate Heel to Knee</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="altHeelToKnee"
              value={formData?.altHeelToKnee}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">Feet Tapping</label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="feetTapping"
              value={formData?.feetTapping}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Drawing a circle in Hand
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="drawCircleHand"
              value={formData?.drawCircleHand}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block font-medium">
              Drawing a circle in Foot
            </label>
            <input
              type="text"
              className="w-full p-2 border bg-inputbg outline-none rounded"
              name="drawCircleFoot"
              value={formData?.drawCircleFoot}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="mt-6 text-lg">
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

export default BalanceAssessmentForm;
