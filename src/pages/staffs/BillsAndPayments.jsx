import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { Link } from "react-router-dom";

const BillsAndPayments = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const isConsultant = user?.role === "consultant-physio";

  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyPending, setShowOnlyPending] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const getAllBills = async () => {
    try {
      const response = await Axios.get("/newbill/get");
      if (response?.data?.response) {
        setBills(response.data?.response?.reverse() || []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllBills();
  }, []);

  // Filter and Pagination Logic
  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bill.billID.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPending =
      isConsultant && showOnlyPending ? bill.balanceAmount > 0 : true;

    return matchesSearch && matchesPending;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBills = filteredBills.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredBills.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Bills & Payments
          </h2>
          <p className="text-gray-600 mt-2">Manage all billing records here</p>
        </div>
        <div className="flex items-center gap-6">
          {isConsultant && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="pendingFilter"
                className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                checked={showOnlyPending}
                onChange={(e) => {
                  setShowOnlyPending(e.target.checked);
                  setCurrentPage(1);
                }}
              />
              <label
                htmlFor="pendingFilter"
                className="text-gray-700 font-medium cursor-pointer"
              >
                Show Pending Only
              </label>
            </div>
          )}
          <input
            type="text"
            placeholder="Search by Bill ID or Name..."
            className="border rounded-lg px-4 py-2 w-64 outline-none"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        {loading ? (
          <p className="text-center p-4">Loading bills...</p>
        ) : currentBills.length > 0 ? (
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-indigo-900 text-white uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-3">S No</th>
                <th className="px-6 py-3">Bill ID</th>
                <th className="px-6 py-3">Patient Name</th>
                <th className="px-6 py-3">Age</th>
                <th className="px-6 py-3">Contact No</th>
                {isConsultant && (
                  <>
                    <th className="px-6 py-3">Total Amount</th>
                    <th className="px-6 py-3">Pending Amount</th>
                  </>
                )}
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentBills.map((bill, index) => (
                <tr
                  key={bill._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-3">{indexOfFirstItem + index + 1}</td>
                  <td className="px-6 py-3">{bill.billID}</td>
                  <td className="px-6 py-3">{bill.name}</td>
                  <td className="px-6 py-3">{bill.age}</td>
                  <td className="px-6 py-3">{bill.ContactNo}</td>
                  {isConsultant && (
                    <>
                      <td className="px-6 py-3 font-medium">
                        ₹{bill.totalAmount?.toLocaleString() || 0}
                      </td>
                      <td
                        className={`px-6 py-3 font-bold ${
                          bill.balanceAmount > 0
                            ? "text-red-500"
                            : "text-green-500"
                        }`}
                      >
                        ₹{bill.balanceAmount?.toLocaleString() || 0}
                      </td>
                    </>
                  )}

                  <td className="px-6 py-3">
                    <Link
                      to={`/bills-and-payments/${bill.patientID}`}
                      className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors text-xs font-semibold"
                    >
                      Manage Records
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center p-4">No matching bills found</p>
        )}
      </div>

      {/* Pagination */}
      {!loading && filteredBills.length > 0 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-gray-600">
            Showing {indexOfFirstItem + 1} -{" "}
            {Math.min(indexOfLastItem, filteredBills.length)} of{" "}
            {filteredBills.length}
          </p>
          <div className="space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className={`px-3 py-1 rounded ${
                currentPage === 1
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Prev
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === totalPages
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillsAndPayments;
