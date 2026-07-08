import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../utils/Axios";
import { toast } from "react-hot-toast";
import { Icon } from "@iconify/react";

const Exercise = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Form for adding a new exercise
  const [exerciseForm, setExerciseForm] = useState({
    exerciseType: "",
    exerciseName: "",
    reps: "",
    sets: "",
    weekDays: "",
    totalWeeks: "",
    muscleJoint: "",
  });

  // List of all exercises from API
  const [exerciseList, setExerciseList] = useState([]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Sorting
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  // Fetch exercises from API
  const getExerciseData = async () => {
    try {
      const res = await axios.get(`/exercise-schedule/get-one/${id}`);
      console.log(res);

      const exercises = res.data.response?.exercises || [];
      setExerciseList(exercises);
    } catch (error) {
      console.error("Error fetching exercises:", error);
      toast.error("Failed to load exercises");
    }
  };

  useEffect(() => {
    getExerciseData();
  }, [id]);

  // Handle input change
  const handleInputChange = (e) => {
    setExerciseForm({
      ...exerciseForm,
      [e.target.name]: e.target.value,
    });
  };

  // Add new exercise
  const postExerciseData = async () => {
    const {
      exerciseName,
      exerciseType,
      reps,
      sets,
      muscleJoint,
      totalWeeks,
      weekDays,
    } = exerciseForm;

    if (
      !exerciseName ||
      !exerciseType ||
      !reps ||
      !sets ||
      !weekDays ||
      !totalWeeks ||
      !muscleJoint
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await axios.post("/exercise-schedule/new", {
        patientID: id,
        exercises: [exerciseForm],
      });

      toast.success("Exercise added successfully");
      setExerciseForm({
        exerciseType: "",
        exerciseName: "",
        reps: "",
        sets: "",
        weekDays: "",
        totalWeeks: "",
        muscleJoint: "",
      });
      getExerciseData(); // Refresh list
    } catch (err) {
      console.error("Error adding exercise:", err);
      toast.error("Failed to add exercise");
    }
  };

  // Sorting handler
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Apply sorting + pagination
  const sortedAndPaginatedData = useMemo(() => {
    let sorted = [...exerciseList];

    if (sortConfig.key) {
      sorted.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return sorted.slice(start, end);
  }, [exerciseList, currentPage, rowsPerPage, sortConfig]);

  const totalPages = Math.ceil(exerciseList.length / rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-4 py-2">
      <div className="flex flex-row items-center gap-2">
        <div
          className="bg-gray-300 rounded-full text-gray-700 hover:bg-gray-600 hover:text-white duration-150 ease-in-out cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <Icon icon="mdi:chevron-left" width="24" height="24" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Exercise</h1>
      </div>

      {/* Form Inputs */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        {[
          { label: "Exercise type", name: "exerciseType" },
          { label: "Exercise Name", name: "exerciseName" },
          { label: "Reps", name: "reps" },
          { label: "Sets", name: "sets" },
          { label: "Days / Week", name: "weekDays" },
          { label: "Total Weeks", name: "totalWeeks" },
          { label: "Targeting Muscle & Joint", name: "muscleJoint" },
        ].map((field) => (
          <div key={field.name} className="flex-1 min-w-[200px]">
            <label className="block font-medium">{field.label}</label>
            <input
              type="text"
              name={field.name}
              value={exerciseForm[field.name]}
              onChange={handleInputChange}
              className="w-full p-2 h-8 border border-gray-300 outline-none rounded"
              required
            />
          </div>
        ))}
      </div>

      <button
        onClick={postExerciseData}
        className="mt-4 bg-indigo-700 text-white px-6 py-2 rounded-md hover:bg-indigo-800 transition text-sm"
      >
        Add Exercise
      </button>

      {/* Table */}
      {exerciseList.length === 0 ? (
        <p className="text-center text-gray-500 mt-8">
          No exercises available.
        </p>
      ) : (
        <>
          <div className="mt-8 overflow-x-auto shadow-md rounded-lg">
            <table className="min-w-full bg-white border border-gray-200">
              {/* Table Header */}
              <thead className="bg-indigo-800 text-white text-sm">
                <tr>
                  {[
                    { key: "exerciseType", label: "Exercise Type" },
                    { key: "exerciseName", label: "Exercise Name" },
                    { key: "reps", label: "Reps", align: "center" },
                    { key: "sets", label: "Sets", align: "center" },
                    { key: "weekDays", label: "Days / week", align: "center" },
                    {
                      key: "totalWeeks",
                      label: "Total weeks",
                      align: "center",
                    },
                    {
                      key: null,
                      label: "Targeting Muscle & Joint",
                      align: "center",
                    },
                  ].map((col) => (
                    <th
                      key={col.key || col.label}
                      className={`px-4 py-3 font-semibold capitalize cursor-pointer hover:bg-indigo-900 ${
                        col.align === "center" ? "text-center" : "text-left"
                      }`}
                      onClick={() => col.key && handleSort(col.key)}
                    >
                      {col.label}{" "}
                      {col.key && sortConfig.key === col.key && (
                        <span>
                          {sortConfig.direction === "asc" ? "Up" : "Down"}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-300">
                {sortedAndPaginatedData.map((ex, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition text-sm">
                    <td className="px-4 py-3 capitalize">{ex.exerciseType}</td>
                    <td className="px-4 py-3  capitalize">{ex.exerciseName}</td>
                    <td className="px-4 py-3 text-center ">{ex.reps}</td>
                    <td className="px-4 py-3 text-center ">{ex.sets}</td>
                    <td className="px-4 py-3 text-center ">{ex.weekDays}</td>
                    <td className="px-4 py-3 text-center ">{ex.totalWeeks}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-700">
                      {ex.muscleJoint}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">Rows per page:</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border rounded px-2 py-1 text-sm"
              >
                {[5, 10, 20, 35, 50].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                <Icon icon="mdi:chevron-left" width="24" height="24" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handlePageChange(i + 1)}
                  className={`px-3 border rounded text-sm ${
                    currentPage === i + 1
                      ? "bg-indigo-900 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                <Icon icon="mdi:chevron-right" width="24" height="24" />
              </button>
            </div>

            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * rowsPerPage + 1} to{" "}
              {Math.min(currentPage * rowsPerPage, exerciseList.length)} of{" "}
              {exerciseList.length} entries
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Exercise;
