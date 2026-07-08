import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Axios from "../../utils/Axios"; // adjust path as needed

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await Axios.post("/user/login", {
        email,
        password,
      });
      console.log("Login response:", response);
      const payload = response?.data?.response ?? response?.data ?? {};
      const data = payload?.user ?? payload;
      sessionStorage.setItem("user", JSON.stringify(data));

      if (!data) {
        throw new Error("User data missing from login response");
      }

      const normalizedRole = (data.role ?? data.specialisation ?? "")
        .toLowerCase()
        .trim();

      if (normalizedRole.includes("receptionist")) {
        navigate("/view-patients");
      } else if (
        normalizedRole.includes("lead") ||
        normalizedRole.includes("senior") ||
        normalizedRole.includes("junior")
      ) {
        navigate("/today-patients");
      } else if (normalizedRole.includes("consultant")) {
        navigate("/consultant-dashboard");
      } else if (normalizedRole.includes("accounts")) {
        navigate("/bills-and-payments");
      } else {
        navigate("/consultant-dashboard");
      }

      toast.success("Login successful!");
    } catch (error) {
      toast.error("Login failed!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-purple-700 via-purple-900 to-black text-white relative">
      {/* Back Button */}
      <button
        onClick={handleBack}
        disabled={loading}
        className="absolute top-6 left-6 flex items-center gap-2 text-sm hover:text-pink-400 transition-colors disabled:opacity-50"
      >
        {`<`}
        <span>Back</span>
      </button>

      {/* Login Card */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 w-[90%] max-w-md shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6">Welcome Back 👋</h2>
        <p className="text-center text-sm text-gray-300 mb-8">
          Login to access your account
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm mb-2 text-gray-200">Email</label>
            <input
              type="email"
              required
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all disabled:opacity-50"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-200">Password</label>
            <input
              type="password"
              required
              disabled={loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all disabled:opacity-50"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition-all transform ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-linear-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 hover:scale-[1.02]"
            }`}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Logging in...
              </div>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Quantum Physio
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
