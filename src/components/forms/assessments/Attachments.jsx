import React, { useEffect, useRef, useState } from "react";
import { FiUpload, FiX } from "react-icons/fi";
import axiosInstance from "../../utilities/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaLink, FaTrash } from "react-icons/fa";

const Attachments = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const inputRef = useRef();
  const [attachments, setAttachments] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
    e.target.value = "";
  };

  const handleRemove = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const getAttachments = async () => {
    try {
      const response = await axiosInstance.get(
        "/assessment-attachment/get/" + id
      );
      setAttachments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpload = async () => {
    const formatDate = (date) => {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      return `${day}-${month}-${year}`;
    };

    const formData = new FormData();
    formData.append("patientID", id);
    formData.append("date", formatDate(new Date()));
    files.forEach((file) => {
      formData.append("attachments", file);
    });

    try {
      const response = await axiosInstance.post(
        "/assessment-attachment/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      getAttachments();
      toast.success("Attachments Added");
    } catch (error) {
      toast.error("Failed to upload documents");
      console.log(error);
    }

    setFiles([]);
  };

  async function handleDelete(attachmentUrl, attachmentNumber) {
    if (!attachmentUrl) {
      console.log(`Attachment ${attachmentNumber} URL is empty or undefined`);
      return;
    }

    try {
      const response = await axiosInstance.patch(
        "/assessment-attachment/delete",
        {
          patientID: id,
          deleteURL: attachmentUrl,
        }
      );

      await getAttachments();
      toast.success(`Attachment ${attachmentNumber} deleted successfully`);
    } catch (error) {
      console.error("Error deleting attachment:", error);
      toast.error(`Failed to delete attachment ${attachmentNumber}`);
    }
  }

  useEffect(() => {
    getAttachments();
  }, []);

  return (
    <div className="mt-4 flex flex-col items-center">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-700 text-white font-medium rounded-xl shadow-sm transition-all duration-200 mb-2 "
      >
        ← Back
      </button>

      <div className="bg-linear-to-r from-violet-400 to-violet-600 border border-violet-500 p-6 rounded-2xl shadow-2xl text-2xl font-semibold text-white tracking-wide mb-6 w-full max-w-xl text-center">
        Patient Attachments
      </div>

      <label
        className="flex flex-col items-center px-6 py-4 bg-white rounded-xl shadow-md border-2 border-dashed border-violet-400 cursor-pointer transition hover:border-violet-600 hover:bg-violet-50 w-full max-w-xl"
        htmlFor="file-upload"
      >
        <FiUpload className="w-12 h-12 text-violet-500 mb-2" />
        <span className="text-violet-700 font-medium mb-2">
          Click to upload attachments
        </span>
        <input
          id="file-upload"
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />
        <span className="text-gray-500 text-sm">Max 3 files</span>
      </label>

      {files.length > 0 && (
        <div className="w-full max-w-xl mt-4 space-y-2">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-violet-50 border border-violet-200 rounded-lg px-4 py-2"
            >
              <span className="truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="ml-2 text-violet-500 hover:text-red-500"
                aria-label="Remove"
              >
                <FiX size={20} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={handleUpload}
            className="mt-4 w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Upload
          </button>
        </div>
      )}

      <div className="mt-4 w-11/12 mx-auto">
        <div className="flex flex-col space-y-2">
          {[1, 2, 3].map((num) => {
            const attachmentUrl = attachments[`attachmentUrl${num}`];
            const hasAttachment = attachmentUrl && attachmentUrl.trim() !== "";

            return (
              <div
                key={num}
                className={`flex items-center justify-between px-3 py-2 rounded-md transition ${
                  hasAttachment
                    ? "bg-violet-100 hover:bg-violet-200"
                    : "bg-gray-100 opacity-50"
                }`}
              >
                {hasAttachment ? (
                  <>
                    <a
                      href={attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline hover:text-blue-800 transition cursor-pointer flex items-center text-lg"
                    >
                      <FaLink /> <span className="mx-4">Attachment {num}</span>
                    </a>
                    <button
                      onClick={() => handleDelete(attachmentUrl, num)}
                      className="text-red-500 hover:text-red-700 transition"
                      aria-label={`Delete Attachment ${num}`}
                    >
                      <FaTrash size={25} />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-gray-400 flex items-center text-lg">
                      <FaLink />{" "}
                      <span className="mx-4">Attachment {num} (Empty)</span>
                    </span>
                    <div className="w-[25px]"></div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Attachments;
