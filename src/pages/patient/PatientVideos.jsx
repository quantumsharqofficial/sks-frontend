import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { FiVideo, FiPlayCircle } from "react-icons/fi";
import { resolveVideoUrl } from "../../utils/videoUrl";

const PatientVideos = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedVideos, setFailedVideos] = useState({});

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const userData = JSON.parse(sessionStorage.getItem("user") || "{}");
        if (!userData || !userData.patientID) return;

        const res = await Axios.get(`/prescribe/patient/${userData.patientID}`);
        const prescriptions = res.data?.response || res.data || [];

        if (Array.isArray(prescriptions)) {
          const allExercises = prescriptions.flatMap(
            (item) =>
              item?.exercises ||
              (item?.url || item?.videoUrl || item?.video ? [item] : [])
          );
          setExercises(allExercises);
        } else if (prescriptions?.exercises) {
          setExercises(prescriptions.exercises);
        } else {
          setExercises([]);
        }
      } catch (err) {
        console.error("Failed to fetch exercises", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExercises();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto animate-fade-in pb-20">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
          <FiVideo size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Exercise Videos</h1>
          <p className="text-gray-500">Watch your prescribed exercises and routines</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Assigned Exercises</h2>

        {!exercises || exercises.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
            <p className="text-gray-500">You currently have no assigned exercise videos.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise, index) => {
              const videoSrc = resolveVideoUrl(
                exercise.url || exercise.videoUrl || exercise.video
              );
              const hasFailed = failedVideos[index];

              return (
                <div
                  key={exercise._id || index}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col"
                >
                  <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                    {videoSrc && !hasFailed ? (
                      <video
                        src={videoSrc}
                        className="w-full h-full object-contain"
                        controls
                        playsInline
                        preload="metadata"
                        onError={() =>
                          setFailedVideos((prev) => ({ ...prev, [index]: true }))
                        }
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gray-100 flex flex-col items-center justify-center p-4 text-center">
                        <FiPlayCircle className="text-amber-500 w-12 h-12 opacity-80 mb-2" />
                        <span className="text-xs text-gray-500">
                          {hasFailed
                            ? "Video unavailable on server"
                            : "No video attached"}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-gray-800 text-lg mb-1">
                      {exercise.exerciseName ||
                        exercise.name ||
                        exercise.title ||
                        `Exercise ${index + 1}`}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-3 flex-grow">
                      {exercise.instructions ||
                        exercise.description ||
                        exercise.notes ||
                        "Follow your physiotherapist's instructions carefully."}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {(exercise.sets || exercise.set) && (
                        <span className="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-lg border border-amber-100">
                          {exercise.sets || exercise.set} Sets
                        </span>
                      )}
                      {(exercise.reps || exercise.rep) && (
                        <span className="px-2 py-1 bg-orange-50 text-orange-700 text-xs font-semibold rounded-lg border border-orange-100">
                          {exercise.reps || exercise.rep} Reps
                        </span>
                      )}
                      {exercise.noOfDays && (
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg border border-blue-100">
                          {exercise.noOfDays} Days
                        </span>
                      )}
                      {exercise.duration && (
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg border border-blue-100">
                          {exercise.duration}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientVideos;
