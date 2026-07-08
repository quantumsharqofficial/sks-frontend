import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BasicRehabForm from "./BasicRehabForm";
import ParqForm from "./assessments/ParqForm";

const BasicAndParqForm = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("basic");
  return (
    <div className="p-4">
      <div>
        <div
          className="flex items-center text-2xl gap-2 bg-violet-100 border border-violet-500 w-fit rounded-full px-4 py-2 my-4 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <span>Back</span>
        </div>

        <div className="border-b border-gray-300">
          <div className="flex">
            <button
              className={`py-2 px-4 text-lg font-medium transition-colors ${
                activeTab === "basic"
                  ? "text-violet-500 border-b-2 border-violet-500"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("basic")}
            >
              Basic
            </button>
            <button
              className={`py-2 px-4 text-lg font-medium transition-colors ${
                activeTab === "parq"
                  ? "text-violet-500 border-b-2 border-violet-500"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("parq")}
            >
              PARQ
            </button>
          </div>

          <div className="p-4">
            {activeTab === "basic" && (
              <BasicRehabForm setActiveTab={setActiveTab} />
            )}
            {activeTab === "parq" && <ParqForm />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicAndParqForm;
