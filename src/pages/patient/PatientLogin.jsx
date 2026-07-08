import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Axios from "../../utils/Axios";
import logo from "../../assets/logo/logo-transparent.png";

const PatientLogin = () => {
  const navigate = useNavigate();
  const [patientID, setPatientID] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Backend expects username as the patientID, and password as the contact number
      const response = await Axios.post("/user/patient/login", {
        username: patientID,
        password: mobileNumber,
      });

      console.log("Patient Login response:", response);
      // Backend wraps the response twice: response.data.response.response.user
      let payload = response?.data?.response || response?.data || {};
      
      // If it's doubly nested
      if (payload?.response?.user) {
        payload = payload.response;
      }
      
      const data = payload?.user || payload;
      
      // Store user data
      sessionStorage.setItem("user", JSON.stringify(data));

      toast.success("Login successful!");
      navigate("/patient/dashboard");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-pink-50 via-white to-pink-100 text-gray-800 relative">
      <button
        onClick={handleBack}
        disabled={loading}
        className="absolute top-6 left-6 flex items-center gap-2 text-sm text-gray-600 hover:text-pink-500 transition-colors disabled:opacity-50"
      >
        {`<`} Back
      </button>

      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-8 w-[90%] max-w-md shadow-2xl">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="SKS HOSPITAL Logo" className="h-24 w-auto object-contain drop-shadow-lg" />
        </div>
        <h2 className="text-3xl font-bold text-center mb-2">Patient Portal</h2>
        <p className="text-center text-sm text-gray-500 mb-8">
          Enter your Patient ID and Mobile Number to access your dashboard.
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Patient ID</label>
            <input
              type="text"
              required
              disabled={loading}
              value={patientID}
              onChange={(e) => setPatientID(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all disabled:opacity-50"
              placeholder="RPCYYYYMMDD-XXXX"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Mobile Number</label>
            <input
              type="password"
              required
              disabled={loading}
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all disabled:opacity-50"
              placeholder="Enter your 10-digit number"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition-all transform ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-linear-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-md hover:shadow-lg"
            }`}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Logging in...
              </div>
            ) : (
              "Login to Portal"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PatientLogin;
