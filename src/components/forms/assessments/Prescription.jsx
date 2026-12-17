import React, { useState, useEffect } from "react";
import { Modal } from "antd";
import Axios from "../../../utils/Axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import VideoUpload from "../../VideoUpload";
import { resolveVideoUrl } from "../../../utils/videoUrl";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

const Prescription = ({ patientID }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientID,
    assesmentDate: new Date().toISOString().split("T")[0],
    diagonsis: "",
    nextReview: "",
    reasonForVisit: "",
    treatmentPlan: "",
    noOfDays: "",
    contraindication: "",
    followUp: "",
    homeAdvice: "",
  });
  const [data, setData] = useState([]);
  const [rows, setRows] = useState([]);
  const [listeningField, setListeningField] = useState(null);
  const [videoURL, setVideoURL] = useState("");
  const [videoError, setVideoError] = useState(false);

  // Fetch video details
  const getVideoDetails = async () => {
    try {
      const response = await Axios.get("/videos/getAllVideos");
      setData(response.data.response);
      // console.log(response.data.response[0].videoDetails);
    } catch (error) {
      console.error("Error fetching video details:", error);
    }
  };
  // Use Effect to fetch video details on component mount
  useEffect(() => {
    getVideoDetails();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  // Handle row input changes
  const handleRowInputChange = (index, e) => {
    const { name, value } = e.target;
    setRows((prevRows) => {
      const updatedRows = [...prevRows];
      updatedRows[index] = {
        ...updatedRows[index],
        [name]: name === "name" ? value : Number(value) || value,
      };
      return updatedRows;
    });
  };

  // Handle category and video options for each row
  const handleCategoryChange = (index, e) => {
    const categoryName = e.target.value;
    setRows((prevRows) => {
      const updatedRows = [...prevRows];
      const selectedCategoryData = data.find(
        (item) => item.categoryName === categoryName
      );
      updatedRows[index] = {
        ...updatedRows[index],
        selectedCategory: categoryName,
        videoOptions: selectedCategoryData
          ? selectedCategoryData.videoDetails
          : [],
        selectedVideo: { name: "", url: "" },
      };

      return updatedRows;
    });
  };

  const getvideoOption = (category) => {
    const categoryName = category;
    const selectedCategoryData = data.find(
      (item) => item.categoryName === categoryName
    );
    const videoOptions = selectedCategoryData
      ? selectedCategoryData.videoDetails
      : [];

    return videoOptions;
  };

  const handleVideoDataChange = (index, e) => {
    const selectedUrl = e.target.value;
    setRows((prevRows) => {
      const updatedRows = [...prevRows];
      const options =
        updatedRows[index].videoOptions?.length > 0
          ? updatedRows[index].videoOptions
          : getvideoOption(updatedRows[index].selectedCategory);
      const selectedVideoData = options.find(
        (video) => video.url === selectedUrl
      );
      updatedRows[index] = {
        ...updatedRows[index],
        videoOptions: options,
        selectedVideo: {
          name: selectedVideoData ? selectedVideoData.title : "",
          url: selectedVideoData ? selectedVideoData.url : "",
        },
      };

      return updatedRows;
    });
  };

  const handleVoiceInput = (field) => {
    if (!SpeechRecognition) {
      toast.error("Speech recognition is not supported in this browser.");
      return;
    }

    // Toggle stop if already listening
    if (listeningField === field && recognition) {
      recognition.stop();
      setListeningField(null);
      toast.info("Voice recognition stopped.");
      return;
    }

    // Stop if listening to another field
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
    ${isListening
        ? "bg-red-500 text-white animate-pulse"
        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }
  `;
  };

  // Add a new row to the exercise table
  const handleAddRow = (e) => {
    e.preventDefault();
    setRows((prevRows) => [
      ...prevRows,
      {
        id: prevRows.length + 1,
        selectedCategory: "",
        videoOptions: [],
        selectedVideo: { name: "", url: "" },
        reps: 0,
        sets: 0,
        noOfDays: 0,
        payment: 0,
        expDate: "",
      },
    ]);
  };

  // Delete a row from the exercise table
  const handleDeleteRow = (index) => {
    setRows((prevRows) => prevRows.filter((_, rowIndex) => rowIndex !== index));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare data to send to the backend
    const dataToSend = {
      patientID,
      nextReview: formData.nextReview,
      reasonForVisit: formData.reasonForVisit,
      treatmentPlan: formData.treatmentPlan,
      noOfDays: formData.noOfDays,
      contraindication: formData.contraindication,
      followUp: formData.followUp,
      homeAdvice: formData.homeAdvice,
      assesmentDate: formData.assesmentDate,
      diagonsis: formData.diagonsis,
      exercises: rows.map((row) => ({
        name: row.selectedVideo.name,
        url: row.selectedVideo.url,
        reps: row.reps,
        sets: row.sets,
        noOfDays: row.noOfDays,
        payment: row.payment,
        category: row.selectedCategory,
        expDate: row.expDate,
      })),
    };

    try {
      const response = await Axios.post("/prescribe/new", dataToSend);

      toast.success("Prescription added successfully!");

      navigate(-1);
    } catch (err) {
      console.error("Error submitting prescription:", err);
      toast.error("Failed to submit prescription.");
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    // Prepare data to send to the backend
    const dataToSend = {
      patientID,
      nextReview: formData.nextReview,
      reasonForVisit: formData.reasonForVisit,
      treatmentPlan: formData.treatmentPlan,
      noOfDays: formData.noOfDays,
      contraindication: formData.contraindication,
      followUp: formData.followUp,
      homeAdvice: formData.homeAdvice,
      assesmentDate: formData.assesmentDate,
      diagonsis: formData.diagonsis,
      exercises: rows.map((row) => ({
        name: row.selectedVideo.name,
        url: row.selectedVideo.url,
        reps: row.reps,
        sets: row.sets,
        noOfDays: row.noOfDays,
        payment: row.payment,
        category: row.selectedCategory,
        expDate: row.expDate,
      })),
    };
    const { ItemId, ...updadefiled } = dataToSend;

    try {
      const response = await Axios.patch(
        `/prescribe/update/${formData.ItemId}`,
        updadefiled
      );
      toast.success("Prescription update successfully!");

      navigate(-1);
    } catch (err) {
      console.error("Error submitting prescription:", err);
      toast.error("Failed to submit prescription.");
    }
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await Axios.get(`/prescribe/patient/${patientID}`);

        if (
          Array.isArray(response.data?.response) &&
          response.data.response.length > 0
        ) {
          const latestPrescription = response.data.response[0];
          setFormData(latestPrescription);
          const exercises = latestPrescription?.exercises || [];

          const mappedRows = exercises.map((exercise, index) => ({
            selectedVideo: {
              name: exercise.name,
              url: exercise.url,
            },
            id: index + 1,
            reps: exercise.reps,
            sets: exercise.sets,
            noOfDays: exercise.noOfDays,
            selectedCategory: exercise.category,
            payment: exercise.payment,
            expDate: exercise.expDate,
            videoOptions: getvideoOption(exercise.category),
          }));

          setRows(mappedRows);
        }
      } catch (error) {
        console.log("Error fetching patient data:", error);
      }
    };
    getData();
    return () => { };
  }, [patientID]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-lg">
      <form className="w-full p-6 rounded" onSubmit={handleSubmit}>
        <div className="max-w-4xl mx-auto">
          {[
            {
              id: "assesmentDate",
              name: "assesmentDate",
              type: "date",
              label: "Assessment Date",
              defaultValue: new Date().toISOString().split("T")[0],
            },
            { id: "diagonsis", name: "diagonsis", label: "Diagnosis" },
            {
              id: "treatmentPlan",
              name: "treatmentPlan",
              label: "Treatment Plan",
            },
            { id: "noOfDays", name: "noOfDays", label: "No. of Days" },
            {
              id: "nextReview",
              name: "nextReview",
              type: "date",
              label: "Next Review *",
            },
            {
              id: "reasonForVisit",
              name: "reasonForVisit",
              label: "Reason For Visit",
              type: "select",
            },
            {
              id: "contraindication",
              name: "contraindication",
              label: "Contraindication",
            },
            { id: "homeAdvice", name: "homeAdvice", label: "Home Advice" },
          ].map(({ id, name, type, label, defaultValue }) => (
            <div className="mb-4" key={id}>
              <label
                htmlFor={id}
                className="block text-gray-700 font-bold mb-2"
              >
                {label}
              </label>
              {name === "contraindication" ? (
                <div className="flex flex-row flex-wrap justify-start items-center gap-5">
                  <div className="flex flex-row justify-center items-center gap-2 bg-gray-200 p-2 border border-slate-300 rounded-md">
                    <input
                      type="radio"
                      value="red"
                      name="contraindication"
                      onChange={handleChange}
                      checked={formData?.contraindication === "red"}
                    />
                    <p>Red Flag</p>
                  </div>
                  <div className="flex flex-row justify-center items-center gap-2 bg-gray-200 p-2 border border-slate-300 rounded-md">
                    <input
                      type="radio"
                      value="yellow"
                      name="contraindication"
                      onChange={handleChange}
                      checked={formData?.contraindication === "yellow"}
                    />
                    <p>Yellow Flag</p>
                  </div>
                  <div className="flex flex-row justify-center items-center gap-2 bg-gray-200 p-2 border border-slate-300 rounded-md">
                    <input
                      type="radio"
                      value="green"
                      name="contraindication"
                      onChange={handleChange}
                      checked={formData?.contraindication === "green"}
                    />
                    <p>Green Flag</p>
                  </div>
                  <div className="flex flex-row justify-center items-center gap-2 bg-gray-200 p-2 border border-slate-300 rounded-md">
                    <input
                      type="radio"
                      value="black"
                      name="contraindication"
                      onChange={handleChange}
                      checked={formData?.contraindication === "black"}
                    />
                    <p>Black Flag</p>
                  </div>
                </div>
              ) : name === "reasonForVisit" ? (
                <select
                  id={id}
                  name={name}
                  value={`${formData?.[name]}` || ""}
                  onChange={handleChange}
                  className="p-2 border border-gray-300 rounded w-full bg-inputbg"
                >
                  <option value="">Select Reason</option>
                  <option value="Regular Treatment">Regular Treatment</option>
                  <option value="Exercise Progression">
                    Exercise Progression
                  </option>
                  <option value="Follow Up">Follow Up</option>
                </select>
              ) : name === "diagonsis" || name === "treatmentPlan" ? (
                <div className="flex items-center">
                  <input
                    type="text"
                    id={id}
                    name={name}
                    value={formData?.[name] || ""}
                    onChange={handleChange}
                    placeholder={
                      listeningField === name ? "🎤 Listening..." : ""
                    }
                    className={`p-2 border rounded w-full bg-inputbg outline-none ${listeningField === name
                        ? "border-red-400"
                        : "border-gray-300"
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleVoiceInput(name)}
                    className={getMicButtonClass(name)}
                    title="Voice input"
                  >
                    🎤
                  </button>
                </div>
              ) : (
                <input
                  type={type || "text"}
                  id={id}
                  name={name}
                  value={
                    name === "assesmentDate"
                      ? formData?.[name] || defaultValue || ""
                      : formData?.[name] || ""
                  }
                  onChange={handleChange}
                  placeholder=""
                  className="p-2 border border-gray-300 rounded w-full bg-inputbg"
                />
              )}
            </div>
          ))}

          <div className="mb-4">
            <label
              htmlFor="followUp"
              className="block text-gray-700 font-bold mb-2"
            >
              Follow Up
            </label>
            <select
              name="followUp"
              value={formData?.followUp || ""}
              onChange={handleChange}
              className="p-2 border border-gray-300 rounded w-full bg-inputbg"
            >
              <option value="">Select</option>
              <option value="Daily">Daily</option>
              <option value="AlternativeDays">Alternative Days</option>
              <option value="3DaysOnce">3 Days Once</option>
              <option value="WeeklyOnce">Weekly Once</option>
            </select>
          </div>
        </div>
        <div className="py-4">
          <VideoUpload getVideoDetails={getVideoDetails} categories={data} />
        </div>

        <div className="mt-8">
          <h1 className="text-2xl text-center font-semibold mb-2">
            Exercise Video
          </h1>
          <div className="overflow-auto">
            <table className="table-auto w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2">Sr No</th>
                  <th className="border p-2">Categories</th>
                  <th className="border p-2">Name of Exercise</th>
                  <th></th>
                  <th className="border p-2">Reps</th>
                  <th className="border p-2">Sets</th>
                  <th className="border p-2">No of Days</th>
                  <th className="border p-2">Prs. End Date</th>
                  <th className="border p-2">Payment</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <td className="border p-2">{row.id}</td>
                    <td>
                      <select
                        value={row.selectedCategory || ""}
                        onChange={(e) => handleCategoryChange(index, e)}
                        className="p-2 border border-gray-300 rounded w-full bg-inputbg"
                      >
                        <option value="">Select a category</option>
                        {data.map((category) => (
                          <option
                            key={category.categoryName}
                            value={category.categoryName}
                          >
                            {category.categoryName}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        value={row.selectedVideo.url || ""}
                        onChange={(e) => handleVideoDataChange(index, e)}
                        className="p-2 border border-gray-300 rounded w-full bg-inputbg"
                      >
                        <option value="">Select a video</option>
                        {(row.videoOptions?.length > 0
                          ? row.videoOptions
                          : getvideoOption(row.selectedCategory)
                        ).map((video, i) => (
                          <option
                            key={`${video.url}-${i}`}
                            value={video.url}
                          >
                            {video.title}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => {
                          if (row.selectedVideo.url) {
                            setVideoError(false);
                            setVideoURL(row.selectedVideo.url);
                          }
                        }}
                        disabled={!row.selectedVideo.url}
                        className="px-4 py-1 border border-gray-300 rounded bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        Watch
                      </button>
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        name="reps"
                        value={row.reps}
                        min={0}
                        onChange={(event) => handleRowInputChange(index, event)}
                        placeholder="0"
                        className="w-full p-2 border rounded outline-none bg-inputbg"
                      />
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        name="sets"
                        value={row.sets}
                        min={0}
                        onChange={(event) => handleRowInputChange(index, event)}
                        placeholder="0"
                        className="w-full p-2 border rounded outline-none bg-inputbg"
                      />
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        name="noOfDays"
                        min={0}
                        value={row.noOfDays}
                        onChange={(event) => handleRowInputChange(index, event)}
                        placeholder="0"
                        className="w-full p-2 border rounded outline-none bg-inputbg"
                      />
                    </td>

                    <td className="border p-2">
                      <input
                        type="date"
                        name="expDate"
                        value={row.expDate || ""}
                        onChange={(event) => handleRowInputChange(index, event)}
                        placeholder="0"
                        className="w-36 p-2 border rounded outline-none bg-inputbg"
                      />
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        name="payment"
                        min={0}
                        value={row.payment}
                        onChange={(event) => handleRowInputChange(index, event)}
                        placeholder="0"
                        className="w-full p-2 border rounded outline-none bg-inputbg"
                      />
                    </td>

                    <td className="border p-2">
                      <button
                        type="button"
                        className="px-3 py-1 text-white bg-red-500 rounded"
                        onClick={() => handleDeleteRow(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end my-4">
            <button
              type="button"
              className="px-4 py-2 bg-blue-500 text-white rounded"
              onClick={handleAddRow}
            >
              Add Row
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          {!formData?.ItemId ? (
            <button
              type="submit"
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-500 text-white rounded"
            >
              Submit
            </button>
          ) : (
            <button
              className="px-6 py-2 bg-green-500 text-white rounded"
              type="submit"
              onClick={handleEditSubmit}
            >
              Update
            </button>
          )}
        </div>
      </form>

      <Modal
        open={!!videoURL}
        onCancel={() => {
          setVideoURL("");
          setVideoError(false);
        }}
        footer={null}
        centered
        destroyOnClose
        width={720}
      >
        {videoError ? (
          <div className="p-6 text-center text-red-600 font-medium">
            Unable to load video. Please check if the video file exists on the server.
          </div>
        ) : (
          <video
            key={videoURL}
            src={resolveVideoUrl(videoURL)}
            controls
            autoPlay
            playsInline
            onError={() => setVideoError(true)}
            className="w-full h-96 object-contain rounded-lg bg-black"
          />
        )}
      </Modal>
    </div>
  );
};

export default Prescription;
