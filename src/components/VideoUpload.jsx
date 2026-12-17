import React, { useEffect, useMemo, useRef, useState } from "react";
import Axios from "../utils/Axios";
import { Icon } from "@iconify/react";
import { toast } from "react-hot-toast";

const CUSTOM_CATEGORY_VALUE = "__custom__";

const VideoUpload = ({ getVideoDetails, categories = [] }) => {
  const [folder, setFolder] = useState("");
  const [customFolder, setCustomFolder] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [title, setVideoTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbCategories, setDbCategories] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (categories.length > 0) return;

    let active = true;
    const loadCategories = async () => {
      try {
        const res = await Axios.get("/videos/getAllVideos");
        if (active && Array.isArray(res.data?.response)) {
          setDbCategories(
            res.data.response
              .map((item) => item.categoryName)
              .filter(Boolean)
          );
        }
      } catch (err) {
        console.error("Failed to fetch video categories:", err);
      }
    };
    loadCategories();
    return () => {
      active = false;
    };
  }, [categories.length]);

  const categoryOptions = useMemo(() => {
    const merged = new Map();
    const sourceCategories =
      categories.length > 0 ? categories : dbCategories;

    for (const cat of sourceCategories) {
      const name = typeof cat === "string" ? cat : cat?.categoryName;
      if (name && !merged.has(name.toLowerCase())) {
        merged.set(name.toLowerCase(), { label: name, value: name });
      }
    }
    return Array.from(merged.values());
  }, [categories, dbCategories]);

  const handleFolderChange = (e) => {
    setFolder(e.target.value);
    if (e.target.value !== CUSTOM_CATEGORY_VALUE) {
      setCustomFolder("");
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
  };

  const handleTitleChange = (e) => setVideoTitle(e.target.value);

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();

    const targetFolder =
      folder === CUSTOM_CATEGORY_VALUE ? customFolder.trim() : folder.trim();
    const trimmedTitle = title.trim();

    if (!targetFolder || !file || !trimmedTitle) {
      setIsError(true);
      setMessage("Please select a category, enter a title, and choose a file.");
      return;
    }

    const formData = new FormData();
    formData.append("folder", targetFolder);
    formData.append("title", trimmedTitle);
    formData.append("file", file);

    try {
      setLoading(true);
      setIsError(false);
      setMessage("Uploading... 0%");

      await Axios.post("/upload", formData, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setMessage(`Uploading... ${percent}%`);
          }
        },
      });

      if (getVideoDetails) {
        await getVideoDetails();
      }
      setFile(null);
      setVideoTitle("");
      if (folder === CUSTOM_CATEGORY_VALUE) {
        setFolder(targetFolder);
        setCustomFolder("");
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setIsError(false);
      setMessage("File uploaded successfully.");
      toast.success("Video uploaded successfully!");
    } catch (error) {
      const errMsg =
        error.response?.data?.message || "File upload failed. Please try again.";
      setIsError(true);
      setMessage(errMsg);
      toast.error(errMsg);
      console.error(
        "Error:",
        error.response ? error.response.data : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-linear-to-br from-violet-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="bg-white/80 backdrop-blur-lg p-8 max-w-[550px] w-full rounded-3xl shadow-2xl border border-white/20">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-violet-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
            <Icon
              icon="solar:cloud-upload-bold-duotone"
              className="text-3xl text-white"
            />
          </div>
          <h1 className="text-3xl font-bold bg-linear-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Upload Your File
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Share your workout videos with the community
          </p>
        </div>

        {/* Use div instead of form so VideoUpload works safely inside Prescription's form */}
        <div className="space-y-5">
          {/* Category Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Icon
                icon="solar:folder-open-bold-duotone"
                className="text-lg text-violet-500"
              />
              Category
            </label>
            <div className="relative">
              <select
                value={folder}
                onChange={handleFolderChange}
                className="w-full appearance-none bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 pr-10 text-gray-700 font-medium focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 transition-all cursor-pointer"
              >
                <option value="">Choose a category...</option>
                {categoryOptions.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
                <option value={CUSTOM_CATEGORY_VALUE}>
                  + Add New Category
                </option>
              </select>
              <Icon
                icon="solar:alt-arrow-down-bold"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
            {folder === CUSTOM_CATEGORY_VALUE && (
              <input
                type="text"
                value={customFolder}
                onChange={(e) => setCustomFolder(e.target.value)}
                placeholder="Enter new category name..."
                className="mt-3 w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-700 font-medium focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 transition-all placeholder:text-gray-400"
              />
            )}
          </div>

          {/* File Upload */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Icon
                icon="solar:video-library-bold-duotone"
                className="text-lg text-violet-500"
              />
              Video File
            </label>
            <div className="relative">
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-input"
                accept="video/*"
              />
              <label
                htmlFor="file-input"
                className="flex items-center justify-between w-full bg-white border-2 border-dashed border-gray-300 rounded-xl px-4 py-4 cursor-pointer hover:border-violet-400 hover:bg-violet-50/50 transition-all group"
              >
                <span className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 shrink-0 bg-violet-100 rounded-lg flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                    <Icon
                      icon="solar:file-smile-bold-duotone"
                      className="text-xl text-violet-600"
                    />
                  </div>
                  <span className="text-gray-600 font-medium truncate">
                    {file ? file.name : "Click to select file"}
                  </span>
                </span>
                <Icon
                  icon="solar:upload-linear"
                  className="text-xl shrink-0 text-gray-400 group-hover:text-violet-500 transition-colors"
                />
              </label>
            </div>
          </div>

          {/* Title Input */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Icon
                icon="solar:text-bold-duotone"
                className="text-lg text-violet-500"
              />
              Video Title
            </label>
            <input
              type="text"
              value={title}
              onChange={handleTitleChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Enter a descriptive title..."
              className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gray-700 font-medium focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 transition-all placeholder:text-gray-400"
            />
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full font-bold rounded-xl px-6 py-4 transition-all flex items-center justify-center gap-3 text-base shadow-lg ${loading
                ? "bg-gray-300 cursor-not-allowed text-gray-500"
                : "bg-linear-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
              }`}
          >
            {loading ? (
              <>
                <Icon
                  icon="svg-spinners:180-ring-with-bg"
                  className="text-2xl"
                />
                {message || "Uploading..."}
              </>
            ) : (
              <>
                <Icon icon="solar:upload-bold" className="text-xl" />
                Upload Video
              </>
            )}
          </button>
        </div>

        {/* Status Message */}
        {message && !loading && (
          <div
            className={`mt-6 flex items-center gap-3 p-4 rounded-xl ${!isError
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
              }`}
          >
            <Icon
              icon={
                !isError
                  ? "solar:check-circle-bold"
                  : "solar:close-circle-bold"
              }
              className={`text-2xl ${!isError ? "text-green-600" : "text-red-600"
                }`}
            />
            <p
              className={`font-semibold ${!isError ? "text-green-700" : "text-red-700"
                }`}
            >
              {message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoUpload;
