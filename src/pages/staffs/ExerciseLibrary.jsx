import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import Axios from "../../utils/Axios";
import VideoUpload from "../../components/VideoUpload";
import { resolveVideoUrl } from "../../utils/videoUrl";
import { toast } from "react-hot-toast";

const ExerciseLibrary = () => {
  const [data, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoError, setVideoError] = useState(false);
  const videosPerPage = 10;

  // ✅ Fetch all video data
  const getVideoDetails = async () => {
    try {
      const response = await Axios.get("/videos/getAllVideos");
      const list = Array.isArray(response.data?.response)
        ? response.data.response
        : [];
      setData(list);
      setSelectedCategory((prev) => {
        if (prev) {
          const matched = list.find(
            (c) => c._id === prev._id || c.categoryName === prev.categoryName
          );
          if (matched) return matched;
        }
        return list[0] || null;
      });
    } catch (error) {
      console.error("Error fetching video details:", error);
      toast.error("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getVideoDetails();
  }, []);

  // 🌀 Loading UI
  if (loading)
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );

  // 🔍 Filter videos by search query (case-insensitive)
  const filteredVideos = (selectedCategory?.videoDetails || []).filter((video) =>
    video.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 📄 Pagination logic (now uses filtered videos)
  const totalVideos = filteredVideos.length;
  const totalPages = Math.ceil(totalVideos / videosPerPage);
  const startIndex = (currentPage - 1) * videosPerPage;
  const currentVideos = filteredVideos.slice(
    startIndex,
    startIndex + videosPerPage
  );

  // 🔁 Handle category change
  const handleCategoryChange = (id) => {
    const cat = data.find((c) => c._id === id);
    setSelectedCategory(cat);
    setSearchQuery("");
    setCurrentPage(1);
  };

  const deleVideo = async (id) => {
    try {
      await Axios.delete(`/videos/delete/${id}`);
      toast.success("Video deleted successfully");
      await getVideoDetails();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete video");
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <VideoUpload getVideoDetails={getVideoDetails} categories={data} />

        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                Exercise Video Library
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Browse and watch exercise videos by category
              </p>
            </div>

            {/* Category Dropdown */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <label className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                Select Category:
              </label>
              <select
                value={selectedCategory?._id || ""}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full sm:w-auto bg-white border-2 border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 font-medium focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all shadow-sm hover:border-purple-300"
              >
                {data.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.categoryName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6 flex items-center gap-3">
            <input
              type="text"
              placeholder="Search videos by title..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full sm:max-w-md border-2 border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all shadow-sm"
            />
          </div>

          {/* Stats Bar */}
          <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg">
              <span className="text-purple-600 font-bold text-lg">
                {selectedCategory?.videoDetails?.length || 0}
              </span>
              <span className="text-gray-600 text-sm">Total Videos</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
              <span className="text-blue-600 font-bold text-lg">
                {data.length}
              </span>
              <span className="text-gray-600 text-sm">Categories</span>
            </div>
          </div>
        </div>

        {/* Video Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-linear-to-r from-purple-50 to-pink-50">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Video Title
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentVideos.map((video, index) => (
                  <tr
                    key={video._id}
                    className="hover:bg-linear-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200"
                  >
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-linear-to-r from-purple-100 to-pink-100 text-purple-700 font-bold text-sm">
                        {(startIndex + index + 1).toString().padStart(2, "0")}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm sm:text-base font-medium text-gray-900">
                        {video.title}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setVideoError(false);
                            setSelectedVideo(video.url);
                          }}
                          className="bg-linear-to-r from-purple-600 to-pink-600 text-white px-4 sm:px-6 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                          Watch
                        </button>
                        <button
                          onClick={() => deleVideo(video._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentVideos.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <svg
                          className="w-16 h-16 text-gray-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                        <p className="text-gray-500 font-medium">
                          No videos found in this category
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row justify-center items-center mt-6 gap-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-lg font-semibold transition-all ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white text-purple-600 border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400 shadow-sm"
              }`}
            >
              ← Previous
            </button>

            <div className="flex flex-wrap justify-center gap-2">
              {(() => {
                const maxVisible = 5;
                let start = Math.max(
                  1,
                  currentPage - Math.floor(maxVisible / 2)
                );
                let end = start + maxVisible - 1;
                if (end > totalPages) {
                  end = totalPages;
                  start = Math.max(1, end - maxVisible + 1);
                }

                const pages = [];
                for (let i = start; i <= end; i++) {
                  pages.push(
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        currentPage === i
                          ? "bg-linear-to-r from-purple-600 to-pink-600 text-white shadow-md scale-105"
                          : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-purple-300"
                      }`}
                    >
                      {i}
                    </button>
                  );
                }

                return (
                  <>
                    {start > 1 && (
                      <>
                        <button
                          onClick={() => setCurrentPage(1)}
                          className="px-4 py-2 rounded-lg font-semibold bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-purple-300"
                        >
                          1
                        </button>
                        {start > 2 && (
                          <span className="px-2 text-gray-400">...</span>
                        )}
                      </>
                    )}

                    {pages}

                    {end < totalPages && (
                      <>
                        {end < totalPages - 1 && (
                          <span className="px-2 text-gray-400">...</span>
                        )}
                        <button
                          onClick={() => setCurrentPage(totalPages)}
                          className="px-4 py-2 rounded-lg font-semibold bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-purple-300"
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </>
                );
              })()}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-lg font-semibold transition-all ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white text-purple-600 border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400 shadow-sm"
              }`}
            >
              Next →
            </button>
          </div>
        )}

        {/* Video Modal */}
        <Modal
          open={!!selectedVideo}
          onCancel={() => {
            setSelectedVideo(null);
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
              key={selectedVideo}
              src={resolveVideoUrl(selectedVideo)}
              controls
              autoPlay
              playsInline
              onError={() => setVideoError(true)}
              className="w-full h-96 object-contain rounded-lg bg-black"
            />
          )}
        </Modal>
      </div>
    </div>
  );
};

export default ExerciseLibrary;
