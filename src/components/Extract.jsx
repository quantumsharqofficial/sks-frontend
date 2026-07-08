import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Axios from "../utils/Axios";
import toast from "react-hot-toast";

function Extract() {
  const { id, name } = useParams();
  const [viewExtractButton, setViewExtractButton] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [images, setImages] = useState([]);
  const MAX_IMAGES = 30;
  // 🎥 Start Camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  // 🛑 Stop Camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  // 📸 Capture Image
  const captureImage = () => {
    if (images.length >= MAX_IMAGES) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");
    setImages((prev) => [...prev, imageData]);
  };
  const handleSubmit = async () => {
    try {
      if (images.length !== MAX_IMAGES) {
        toast.error("Please capture 30 images");
        return;
      }

      const formData = new FormData();

      const empName = name.replace(/\s+/g, ""); // remove spaces
      const empID = id;

      for (let i = 0; i < images.length; i++) {
        const response = await fetch(images[i]);
        const blob = await response.blob();

        const file = new File([blob], `${empName}_${empID}_${i + 1}.png`, {
          type: "image/png",
        });

        formData.append("Faces", file);
      }

      const res = await Axios.post(
        "/employee/add-face", // ✅ use your backend route
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      toast.success("Employee Face Submitted successfully");
      console.log(res.data);
      setViewExtractButton(true);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload Failed ❌");
    }
  };

  const handleExtract = async () => {
    try {
      if (images.length === 0) {
        toast.error("No images captured ❌");
        return;
      }

      const empName = name.replace(/\s+/g, "");
      const empID = id;

      const payload = {
        employee: `${empName}_${empID}`,
      };

      const res = await Axios.post(
        "https://ramflask.qsisphysio.com/training",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log(res.data);
      toast.success("Face Extracted Successfully ✅");
    } catch (error) {
      console.error("Extract error:", error);
      toast.error("Extraction Failed ❌");
    }
  };

  // Auto cleanup
  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f5f7] p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT CARD */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-yellow-200">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-yellow-500">
              Employee Face Capture
            </h2>
          </div>

          {/* Camera Preview */}
          <div className="bg-black h-1/2 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              className="h-full w-full object-cover"
            />
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {/* Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={startCamera}
              className="px-5 py-2 rounded-full bg-blue-600 text-white"
            >
              Start Camera
            </button>

            <button
              onClick={captureImage}
              className="px-5 py-2 rounded-full bg-green-600 text-white"
            >
              Capture
            </button>

            <button
              onClick={stopCamera}
              className="px-5 py-2 rounded-full bg-red-600 text-white"
            >
              Stop Camera
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Captured:{" "}
            <span className="text-purple-600 font-semibold">
              {images.length}
            </span>
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-yellow-200">
          <h2 className="text-xl font-semibold text-purple-600 mb-4">
            Preview & Extract
          </h2>

          <div className="grid grid-cols-3 gap-4 max-h-[520px] overflow-y-auto pr-2">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative h-full bg-black rounded-xl overflow-hidden"
              >
                <img
                  src={img}
                  alt="capture"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 text-xs bg-black/50 text-white px-2 py-0.5 rounded-full">
                  #{index + 1}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between ">
            <button
              disabled={!viewExtractButton}
              className={`px-6 py-2 rounded-full font-medium text-white transition  ${
                viewExtractButton
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
              onClick={() => handleExtract()}
            >
              Extract
            </button>{" "}
            <button
              disabled={images.length !== MAX_IMAGES}
              className={`px-6 py-2 rounded-full font-medium text-white transition  ${
                images.length === MAX_IMAGES
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
              onClick={() => handleSubmit()}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Extract;
