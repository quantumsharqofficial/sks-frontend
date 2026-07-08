import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import Axios from "../../utils/Axios";

const ConsultantChat = () => {
  const [patients, setPatients] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("Chats");
  const [searchQuery, setSearchQuery] = useState("");
  const patientsPerPage = 10;

  const fetchPatientData = async () => {
    try {
      const response = await Axios.get("/patient/get-patient");
      setPatients(response.data.response);
      console.log(response.data.response);
    } catch (error) {
      console.error("Error fetching patient data:", error);
    }
  };

  const openDialog = (patient) => {
    setSelectedPatient(patient);
    setIsDialogVisible(true);
  };

  const closeDialog = () => {
    setSelectedPatient(null);
    setIsDialogVisible(false);
  };

  const filteredPatients = patients.filter((patient) => {
    const searchStr = searchQuery.toLowerCase();
    return (
      patient.patientID?.toString().toLowerCase().includes(searchStr) ||
      patient.name?.toLowerCase().includes(searchStr) ||
      patient.contactNo?.toString().includes(searchStr)
    );
  });

  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients.slice(
    indexOfFirstPatient,
    indexOfLastPatient
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleDeleteChat = async (_id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this chat?"
    );
    if (!isConfirmed) return;

    try {
      const response = await Axios.delete(`/senior-chat/delete/${_id}`);
      toast.success("Chat deleted successfully");
      getChats();
      console.log("Chat deleted:", response);
    } catch (error) {
      console.error("Error deleting chat:", error);
    }
  };
  const handleSend = async () => {
    try {
      const response = await Axios.post("/senior-chat/new-chat", {
        patientId: selectedPatient.patientID,
        patientName: selectedPatient.name,
        seniorChat: message,
        juniorReplyMessage: "",
      });
      toast.success("Message sent successfully");
      console.log("Message sent:", response);

      setMessage("");
      closeDialog();
    } catch (error) {
      toast.error("Error sending message");
      console.error("Error sending message:", error);
    }
  };

  const getChats = async () => {
    try {
      const response = await Axios.get("/senior-chat/get-chats");
      setMessages(response.data.message);
      console.log("Chats:", response.data.message);
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  };

  useEffect(() => {
    fetchPatientData();
    getChats();
  }, []);

  return (
    <div>
      <div className="p-2 md:p-4">
        <h1 className="text-2xl md:text-4xl my-2 md:my-4 font-medium">
          Chats 👋
        </h1>

        {/* Search Input */}
        <div className="mb-4 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-fit p-2 pl-10 border border-gray-300 rounded-lg"
          />
          <button
            onClick={() => setSearchQuery("")}
            className="bg-red-500 text-white px-3 py-2 rounded-lg"
          >
            Clear
          </button>
        </div>

        {/* Custom Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-4" aria-label="Tabs">
            <button
              className={`py-2 px-4 font-medium text-sm md:text-base border-b-2 ${
                activeTab === "Chats"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500"
              }`}
              onClick={() => setActiveTab("Chats")}
            >
              Chats
            </button>
            <button
              className={`py-2 px-4 font-medium text-sm md:text-base border-b-2 ${
                activeTab === "Replies"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500"
              }`}
              onClick={() => setActiveTab("Replies")}
            >
              Replies from Junior physio
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === "Chats" && (
          <div className="mt-4">
            <>
              {/* Table */}
              <div className="overflow-x-auto">
                <div className="min-w-full inline-block align-middle">
                  <div className="overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            S. No
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Patient ID
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Name
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Age
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Gender
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Phone
                          </th>
                          <th className="p-2 text-left font-bold bg-yellow-500 text-sm md:text-lg uppercase tracking-wider whitespace-nowrap">
                            Chat
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {currentPatients.map((patient, index) => (
                          <tr key={patient._id} className="hover:bg-gray-50">
                            <td className="px-2 md:px-4 py-2 whitespace-nowrap text-sm md:text-lg">
                              {indexOfFirstPatient + index + 1}
                            </td>
                            <td className="p-2 whitespace-nowrap text-sm md:text-lg capitalize">
                              {patient.patientID}
                            </td>
                            <td className="p-2 whitespace-nowrap text-sm md:text-lg capitalize">
                              {patient.name}
                            </td>
                            <td className="p-2 whitespace-nowrap text-sm md:text-lg">
                              {patient.age}
                            </td>
                            <td className="p-2 whitespace-nowrap text-sm md:text-lg capitalize">
                              {patient.gender}
                            </td>
                            <td className="p-2 whitespace-nowrap text-sm md:text-lg">
                              {patient.contactNo}
                            </td>
                            <td className="px-2 md:px-3 py-2 whitespace-nowrap text-sm md:text-lg cursor-pointer">
                              <div
                                className="w-fit border border-gray-500 rounded-lg bg-gray-100 px-2 flex items-center gap-2"
                                onClick={() => openDialog(patient)}
                              >
                                <p>Open</p>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Simple Pagination */}
              <div className="flex justify-center gap-4 mt-4">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition-all duration-300 disabled:opacity-50 disabled:bg-blue-300 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="px-6 py-2 text-sm font-semibold bg-gray-100 rounded-lg border border-gray-300 shadow flex items-center">
                  Page {currentPage} of{" "}
                  {Math.ceil(filteredPatients.length / patientsPerPage)}
                </span>
                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={
                    currentPage ===
                    Math.ceil(filteredPatients.length / patientsPerPage)
                  }
                  className="px-4 py-2 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition-all duration-300 disabled:opacity-50 disabled:bg-blue-300 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </>
          </div>
        )}

        {activeTab === "Replies" && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-4">
              {messages.filter((item) => item.juniorReplyMessage).length > 0 ? (
                messages
                  .filter((item) => item.juniorReplyMessage)
                  .map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-md w-full sm:w-1/2 lg:w-1/4 bg-slate-200 text-base"
                    >
                      <div className="mb-4 flex justify-between flex-wrap gap-2">
                        <h1 className="text-lg font-semibold mt-2 capitalize">
                          Patient Name: <strong>{item.patientName}</strong>
                        </h1>
                        <h1 className="text-base bg-gray-900 text-white rounded-full px-3 py-2 w-fit font-medium">
                          {item.patientId}
                        </h1>
                      </div>
                      <div>
                        <h1 className="font-semibold mb-2">Message</h1>
                        <p className="mb-4 text-gray-700 bg-gray-300 rounded-lg p-2">
                          {item.seniorChat}
                        </p>
                        <h1 className="font-semibold mb-2">Reply</h1>
                        <p className="mb-4 text-gray-700 bg-gray-300 rounded-lg p-2">
                          {item.juniorReplyMessage}
                        </p>
                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => handleDeleteChat(item._id)}
                            className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg text-white flex items-center gap-2"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="w-full text-center p-4">
                  <p className="text-gray-500 text-lg">No replies found</p>
                </div>
              )}{" "}
            </div>
          </div>
        )}

        {/* Dialog */}
        {isDialogVisible && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-4 rounded-md w-full max-w-md">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold">Send Message</h3>
                <button
                  onClick={closeDialog}
                  className="bg-gray-200 p-2 rounded-md"
                >
                  Close
                </button>
              </div>
              {selectedPatient && (
                <div>
                  <div className="flex flex-col flex-wrap md:flex-row md:justify-between gap-2 text-sm md:text-lg capitalize">
                    <p>
                      <strong>Patient ID:</strong> {selectedPatient.patientID}
                    </p>
                    <p>
                      <strong>Name:</strong> {selectedPatient.name}
                    </p>
                  </div>

                  <div className="my-3">
                    <input
                      type="text"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter message to Junior physio"
                      className="w-full text-base p-2 border border-gray-300 rounded-md outline-none"
                    />
                  </div>

                  <button
                    onClick={handleSend}
                    className="flex items-center gap-2 text-sm md:text-lg capitalize bg-green-500 text-white px-3 py-1 rounded-md"
                  >
                    <p>Send </p>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultantChat;
