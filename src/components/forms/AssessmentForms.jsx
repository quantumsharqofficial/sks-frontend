import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Axios from "../../utils/Axios";
import GeneralForm from "./assessments/GeneralForm";
import KneeForm from "./assessments/KneeForm";
import BalanceAssessmentForm from "./assessments/BalanceForm";
import BackAssessmentForm from "./assessments/BackForm";
import ShoulderAssessmentForm from "./assessments/ShoulderForm";
import FmsForm from "./assessments/FmsForm";
import ParqForm from "./assessments/ParqForm";
import Prescription from "./assessments/Prescription";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

const AssessmentForms = () => {
  const { id: patientID } = useParams();
  const [selectedTab, setSelectedTab] = useState("PARQ");
  const navigate = useNavigate();
  const [personalData, setPersonalData] = useState(null);

  useEffect(() => {
    if (patientID) {
      Axios.get(`/patient/get-patient-id/${patientID}`).then((response) => {
        const data = response.data;
        // console.log(response.data.response);
        setPersonalData(data.response);
      });
    } else {
      console.log("Error fetching data");
    }
  }, [patientID]);

  const renderContent = () => {
    const flattenObject = (obj, parent = "", res = {}) => {
      for (let key in obj) {
        // Skip keys that should not be included
        if (key === "_id" || key === "__v") continue;

        let propName = parent ? `${parent}.${key}` : key;
        if (typeof obj[key] === "object" && obj[key] !== null) {
          flattenObject(obj[key], propName, res);
        } else {
          res[propName] = obj[key];
        }
      }
      return res;
    };

    switch (selectedTab) {
      case "General":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold ">
            General Assessment
            </h1>

            <GeneralForm patientID={patientID} />
          </div>
        );

      case "Knee":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              Knee Assessment
            </h1>

            <KneeForm patientID={patientID} />
          </div>
        );

      case "Balance":
        return (
          <div className="">
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              Balance Assessment
            </h1>

            <BalanceAssessmentForm patientID={patientID} />
          </div>
        );

      case "Back":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              Back Assessment
            </h1>

            <div>
              <BackAssessmentForm patientID={patientID} />
            </div>
          </div>
        );

      case "Shoulder":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              Shoulder Assessment
            </h1>

            <div>
              <ShoulderAssessmentForm patientID={patientID} />
            </div>
          </div>
        );
      case "FMS":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              FMS Assessment
            </h1>

            <div>
              <FmsForm patientID={patientID} />
            </div>
          </div>
        );
      case "PARQ":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              PARQ Assessment
            </h1>

            <div>
              <ParqForm patientID={patientID} />
            </div>
          </div>
        );
      case "Prescription":
        return (
          <div>
            <h1 className="text-center mt-3 text-2xl text-assesname font-semibold">
              Prescription Assessment
            </h1>
            <div>
              <Prescription patientID={patientID} />
            </div>
          </div>
        );
      default:
        return (
          <div>
            <div className="text-center mt-3 text-2xl text-assesname font-semibold">
              No Assesment added
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-4">
      <div
        className="flex items-center gap-2 my-4 bg-gray-600 duration-200 ease-in-out py-2 px-4 text-xl w-fit text-white hover:bg-gray-700 rounded-md cursor-pointer"
        onClick={() => navigate(-1)}
      >
        <Icon icon="mdi:chevron-left" width="24" height="24" />{" "}
        <span>Back</span>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full bg-[#fff] rounded">
          {/* Tab Navigation */}
          <div className="bg-yellow-500 rounded-xl mt-4 font-semibold overflow-auto text-xl">
            <ul className="flex justify-between p-4 px-3 py-3">
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "PARQ"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("PARQ")}
              >
                PARQ
              </li>
              <li
                className={`px-2 cursor-pointer ${
                  selectedTab === "General"
                    ? "bg-black text-white px-2 rounded "
                    : ""
                }`}
                onClick={() => setSelectedTab("General")}
              >
                General
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "Knee"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("Knee")}
              >
                Knee
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "Balance"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("Balance")}
              >
                Balance
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "Back"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("Back")}
              >
                Back
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "Shoulder"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("Shoulder")}
              >
                Shoulder
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "FMS"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                }`}
                onClick={() => setSelectedTab("FMS")}
              >
                FMS
              </li>
              <li
                className={` px-2 cursor-pointer ${
                  selectedTab === "Prescription"
                    ? "bg-black text-white px-2 rounded"
                    : ""
                } `}
                onClick={() => setSelectedTab("Prescription")}
              >
                Prescription
              </li>
            </ul>
          </div>

          <div className=" mt-3 h-[998px] pb-4 overflow-auto rounded-xl px-3">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentForms;
