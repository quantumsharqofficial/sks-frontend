import React, { useEffect, useState } from "react";
import img1 from "../../../assets/fms-img-1.png";
import img2 from "../../../assets/fms-img-2.png";
import img3 from "../../../assets/fms-img-3.png";

import Axios from "../../../utils/Axios";
//import { Toast } from "primereact/toast";
import { toast } from "react-hot-toast";

const FmsForm = ({ patientID, generalAssesment }) => {
  const [painValue, setPainValue] = useState(5);

  const today = new Date().toISOString().split("T")[0];

  const initialDataform = {
    patientID,
    assesmentDate: new Date().toISOString().split("T")[0],
    singleLimbStanding: "",
    fmsFlexibility: "",
    plank: "",
    quadripod: "",
    lunges: "",
    slr: "",
    squat: "",
    extraTips: "",
    neckFlexion: "",
    spinalExtension: "",
    spinalFlexion: "",
    spinalRotation: "",
    namazFlexion: "",
    sittingFlexion: "",
    crossFlexion: "",
    sapineFlexion: "",
  };
  const [formData, setFormData] = useState();

  const handleSliderChange = (e) => {
    setPainValue(e.target.value);
  };

  const getFmsAssessment = async () => {
    try {
      const response = await Axios.get(`/fms/patient/${patientID}`);
      if (response.data.response && response.data.response.length > 0) {
        setFormData(response.data.response[0]);
        setPainValue(response.data.response[0].painRating);
      }
    } catch (error) {
      console.error("Error fetching patient data:", error);
    }
  };
  useEffect(() => {
    getFmsAssessment();
  }, [patientID]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post("/fms/new", {
        patientID: patientID,
        assesmentDate: formData.assesmentDate,
        painRating: parseInt(painValue),
        singleLimbStanding: formData.singleLimbStanding,
        fmsFlexibility: formData.fmsFlexibility,
        plank: formData.plank,
        quadripod: formData.quadripod,
        lunges: formData.lunges,
        slr: formData.slr,
        squat: formData.squat,
        extraTips: formData.extraTips,
        neckFlexion: formData.neckFlexion,
        spinalExtension: formData.spinalExtension,
        spinalFlexion: formData.spinalFlexion,
        spinalRotation: formData.spinalRotation,
        namazFlexion: formData.namazFlexion,
        sittingFlexion: formData.sittingFlexion,
        crossFlexion: formData.crossFlexion,
        sapineFlexion: formData.sapineFlexion,
      });
      toast.success("FMS form added successful!");
      getFmsAssessment();
    } catch (e) {
      console.log(e);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.patch(`/fms/update/${formData.ItemId}`, {
        patientID: formData.patientID,
        assesmentDate: formData.assesmentDate,
        painRating: parseInt(painValue),
        singleLimbStanding: formData.singleLimbStanding,
        fmsFlexibility: formData.fmsFlexibility,
        plank: formData.plank,
        quadripod: formData.quadripod,
        lunges: formData.lunges,
        slr: formData.slr,
        squat: formData.squat,
        extraTips: formData.extraTips,
        neckFlexion: formData.neckFlexion,
        spinalExtension: formData.spinalExtension,
        spinalFlexion: formData.spinalFlexion,
        spinalRotation: formData.spinalRotation,
        namazFlexion: formData.namazFlexion,
        sittingFlexion: formData.sittingFlexion,
        crossFlexion: formData.crossFlexion,
        sapineFlexion: formData.sapineFlexion,
      });
      toast.success("FMS form updated successful!");
      getFmsAssessment();
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="container mx-auto p-4 text-lg">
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
            className="w-full bg-linear-to-r from-teal-500 via-teal-200 to-white border h-10 border-teal-500 rounded outline-none appearance-none cursor-pointer"
          />
          <div className="ml-4 flex items-center justify-center outline-none">
            <p className="text-2xl font-bold text-teal-500 border border-teal-500 rounded-full h-10 w-12 px-3 flex items-center justify-center">
              {painValue}
            </p>
          </div>

          <div className="mx-4">
            <input
              type="date"
              name="assesmentDate"
              value={formData?.assesmentDate}
              defaultValue={today}
              onChange={handleChange}
              className="p-2 border bg-inputbg outline-none rounded"
              max={today}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-row max-lg:flex-wrap">
        <div className="w-full">
          <img src={img1} alt="Assessment 1" className="mb-4" />
          <img src={img2} alt="Assessment 2" className="mb-4" />
          <img src={img3} alt="Assessment 3" className="mb-4" />
        </div>
        <div className="w-full ml-4">
          <form onSubmit={handleSubmit}>
            {/* FMS Assessment */}
            <div className="mb-4">
              <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-4">
                <div>
                  <label className="block mb-1">Single Limb Standing</label>
                  <input
                    type="text"
                    name="singleLimbStanding"
                    value={formData?.singleLimbStanding}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">FMS Flexibility</label>
                  <input
                    type="text"
                    name="fmsFlexibility"
                    value={formData?.fmsFlexibility}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Plank</label>
                  <input
                    type="text"
                    name="plank"
                    value={formData?.plank}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Quadripod</label>
                  <input
                    type="text"
                    name="quadripod"
                    value={formData?.quadripod}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Lunges</label>
                  <input
                    type="text"
                    name="lunges"
                    value={formData?.lunges}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">SLR</label>
                  <input
                    type="text"
                    name="slr"
                    value={formData?.slr}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Squat</label>
                  <input
                    type="text"
                    name="squat"
                    value={formData?.squat}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Extra Tips</label>
                  <input
                    type="text"
                    name="extraTips"
                    value={formData?.extraTips}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Neck Flexion</label>
                  <input
                    type="text"
                    name="neckFlexion"
                    value={formData?.neckFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Spinal Extension</label>
                  <input
                    type="text"
                    name="spinalExtension"
                    value={formData?.spinalExtension}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Spinal Flexion</label>
                  <input
                    type="text"
                    name="spinalFlexion"
                    value={formData?.spinalFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Spinal Rotation</label>
                  <input
                    type="text"
                    name="spinalRotation"
                    value={formData?.spinalRotation}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Namaz Flexion</label>
                  <input
                    type="text"
                    name="namazFlexion"
                    value={formData?.namazFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Sitting Flexion</label>
                  <input
                    type="text"
                    name="sittingFlexion"
                    value={formData?.sittingFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Cross Flexion</label>
                  <input
                    type="text"
                    name="crossFlexion"
                    value={formData?.crossFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
                <div>
                  <label className="block mb-1">Supine Flexion</label>
                  <input
                    type="text"
                    name="sapineFlexion"
                    value={formData?.sapineFlexion}
                    onChange={handleChange}
                    className="p-2 border bg-inputbg rounded outline-none w-full"
                  />
                </div>
              </div>
            </div>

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
          </form>
        </div>
      </div>
    </div>
  );
};

export default FmsForm;
