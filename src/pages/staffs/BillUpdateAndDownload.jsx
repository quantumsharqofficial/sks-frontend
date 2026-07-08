import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Axios from "../../utils/Axios";
import BillForm from "../../components/forms/BillForm";
import BillView from "./BillView";

const BillUpdateAndDownload = () => {
  const { id } = useParams();
  const navigation = useNavigate();
  const [activeTab, setActiveTab] = useState("generate");
  const [patientDetails, setPatientDetails] = useState({});

  useEffect(() => {
    const fetchPatientDetails = async () => {
      try {
        const response = await Axios.get(`/patient/get-patient-id/${id}`);
        setPatientDetails(response.data.response || {});
      } catch (error) {
        console.log(error);
      }
    };

    fetchPatientDetails();
  }, [id]);
  return (
    <div>
      <button
        className="m-4 px-4 py-1 bg-gray-200 rounded"
        onClick={() => navigation(-1)}
      >
        Back
      </button>
      <div className="p-4">
        <div>
          <div className="tab-buttons border-b">
            <button
              className={`px-4 py-2 ${
                activeTab === "generate"
                  ? "border-b-2 border-indigo-500 text-indigo-500"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("generate")}
            >
              Generate Bill
            </button>
            <button
              className={`px-4 py-2 ${
                activeTab === "view"
                  ? "border-b-2 border-indigo-500 text-indigo-500"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("view")}
            >
              View / Download
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "generate" && (
              <div className="p-4">
                <BillForm patientDetails={patientDetails} />
              </div>
            )}

            {activeTab === "view" && (
              <div className="p-4">
                <BillView patientDetails={patientDetails} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillUpdateAndDownload;
