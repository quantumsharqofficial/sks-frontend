import React, { useEffect, useState, useRef } from "react";
import Axios from "../../utils/Axios";
import { formatDateReverse } from "../../utils/format";
import { Modal } from "antd";
import { useReactToPrint } from "react-to-print";
import logo from "../../assets/logo/logo-transparent.png";

const RehabBills = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const isConsultant = user?.role === "consultant-physio";

  const printRef = useRef();
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [showOnlyPending, setShowOnlyPending] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: selectedBill?.rehabBillId || "Rehab Bill",
    onBeforeGetContent: () => {
      if (!selectedBill) {
        alert("There is nothing to print");
        return Promise.reject();
      }
      return Promise.resolve();
    },
    pageStyle: `
    @page {
      margin: 20mm;
    }
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        color-adjust: exact;
      }
      /* Force proper flex layout in print */
      .flex {
        display: flex !important;
      }
      .justify-between {
        justify-content: space-between !important;
      }
      .items-start {
        align-items: flex-start !important;
      }
      .flex-shrink-0 {
        flex-shrink: 0 !important;
      }
      .text-right {
        text-align: right !important;
      }
      .text-center {
        text-align: center !important;
      }
      /* Table fixes */
      table {
        display: table !important;
        width: 100% !important;
      }
      thead {
        display: table-header-group !important;
      }
      tbody {
        display: table-row-group !important;
      }
      tr {
        display: table-row !important;
      }
      td, th {
        display: table-cell !important;
        padding: 8px !important;
      }
      .block {
        display: table-cell !important;
      }
      .md\\:table {
        display: table !important;
      }
      .md\\:table-row {
        display: table-row !important;
      }
      .md\\:table-cell {
        display: table-cell !important;
      }
      .md\\:table-header-group {
        display: table-header-group !important;
      }
      .md\\:table-row-group {
        display: table-row-group !important;
      }
    }
  `,
  });

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleViewClick = (bill, detail) => {
    setSelectedBill({ ...bill, ...detail });
    showModal();
  };

  const billsPerPage = 10;

  const fetchRehabBills = async () => {
    try {
      const response = await Axios.get("/rehabBill/get");
      if (response.status === 200) {
        setBills(response.data?.response?.reverse());
        setFilteredBills(response.data?.response);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRehabBills();
  }, []);

  useEffect(() => {
    const results = bills
      .map((bill) => {
        const filteredDetails = bill.details.filter((detail) => {
          const matchesSearch =
            bill.name.toLowerCase().includes(search.toLowerCase()) ||
            bill.patientID.toLowerCase().includes(search.toLowerCase());

          const matchesPending =
            isConsultant && showOnlyPending ? detail.balanceAmtPaid > 0 : true;

          return matchesSearch && matchesPending;
        });

        return filteredDetails.length > 0
          ? { ...bill, details: filteredDetails }
          : null;
      })
      .filter(Boolean);

    setFilteredBills(results);
    setCurrentPage(1);
  }, [search, bills, showOnlyPending]);

  const indexOfLastBill = currentPage * billsPerPage;
  const indexOfFirstBill = indexOfLastBill - billsPerPage;
  const currentBills = filteredBills.slice(indexOfFirstBill, indexOfLastBill);

  const totalPages = Math.ceil(filteredBills.length / billsPerPage);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Rehab Bills</h2>

      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by name or patient ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 w-full border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>
        {isConsultant && (
          <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-md border border-gray-300 shadow-sm">
            <input
              type="checkbox"
              id="rehabPendingFilter"
              className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
              checked={showOnlyPending}
              onChange={(e) => setShowOnlyPending(e.target.checked)}
            />
            <label
              htmlFor="rehabPendingFilter"
              className="text-gray-700 font-medium cursor-pointer"
            >
              Show Pending Only
            </label>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg shadow-lg bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-indigo-900 text-white uppercase text-sm sticky top-0">
              <tr>
                <th className="py-3 px-6 text-left">Name</th>
                <th className="py-3 px-6 text-left">Patient ID</th>
                <th className="py-3 px-6 text-left text-nowrap">
                  Invoice Date
                </th>
                <th className="py-3 px-6 text-left">Contact</th>
                {isConsultant && (
                  <>
                    <th className="py-3 px-6 text-left">Total</th>
                    <th className="py-3 px-6 text-left">Pending</th>
                  </>
                )}
                <th className="py-3 px-6 text-left text-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">
                    Loading...
                  </td>
                </tr>
              ) : currentBills.length > 0 ? (
                currentBills.map((bill) =>
                  bill.details.map((detail, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-6 capitalize text-nowrap">
                        {bill.name}
                      </td>
                      <td className="py-3 px-6 text-nowrap">
                        {bill.patientID}
                      </td>
                      <td className="py-3 px-6 text-nowrap">
                        {formatDateReverse(detail.invoiceDate)}
                      </td>
                      <td className="py-3 px-6 text-nowrap">
                        {bill.contactNo}
                      </td>
                      {isConsultant && (
                        <>
                          <td className="py-3 px-6 font-medium">
                            ₹{detail.totalAmount?.toLocaleString() || 0}
                          </td>
                          <td
                            className={`py-3 px-6 font-bold ${
                              detail.balanceAmtPaid > 0
                                ? "text-red-500"
                                : "text-green-500"
                            }`}
                          >
                            ₹{detail.balanceAmtPaid?.toLocaleString() || 0}
                          </td>
                        </>
                      )}
                      <td className="py-3 px-6 text-nowrap">
                        <button
                          onClick={() => handleViewClick(bill, detail)}
                          className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-md hover:bg-indigo-600 hover:text-white transition-colors font-semibold"
                        >
                          View / Download
                        </button>
                      </td>
                    </tr>
                  ))
                )
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No results found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="flex justify-center mt-6"
          role="navigation"
          aria-label="Pagination Navigation"
        >
          <ul className="inline-flex items-center space-x-2">
            {/* Previous Button */}
            <li>
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`px-4 py-2 text-sm rounded-md border ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-white border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                }`}
                aria-label="Previous Page"
              >
                Prev
              </button>
            </li>

            {/* Page Buttons with Sliding Window */}
            {(() => {
              const maxVisiblePages = 5;
              const startPage = Math.max(
                Math.min(
                  currentPage - Math.floor(maxVisiblePages / 2),
                  totalPages - maxVisiblePages + 1
                ),
                1
              );

              return [...Array(Math.min(maxVisiblePages, totalPages)).keys()]
                .map((i) => startPage + i)
                .map((page) => (
                  <li key={page}>
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 text-sm rounded-md ${
                        currentPage === page
                          ? "bg-indigo-600 text-white border border-indigo-600"
                          : "bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                      }`}
                      aria-current={currentPage === page ? "page" : undefined}
                      aria-label={`Page ${page}`}
                    >
                      {page}
                    </button>
                  </li>
                ));
            })()}

            {/* Next Button */}
            <li>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className={`px-4 py-2 text-sm rounded-md border ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-white border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                }`}
                aria-label="Next Page"
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}

      <Modal
        title="View Rehab Bill"
        open={isModalOpen}
        footer={null}
        width={760}
        onCancel={handleCancel}
        styles={{ maxHeight: "70vh", overflowY: "auto" }}
        style={{ top: 20 }}
      >
        {selectedBill ? (
          <div className="w-full">
            <div id="print-section" ref={printRef} className="p-4">
              <div className="mb-4 flex justify-between items-start">
                <div className="shrink-0">
                  <img src={logo} alt="logo" className="w-40 object-contain" />
                </div>
                <div className="text-right">
                  <h3 className="font-semibold text-base mb-1">
                    Bill No:{" "}
                    <span className="font-medium">
                      {selectedBill.rehabBillId}
                    </span>
                  </h3>
                  <h3 className="font-semibold text-base">
                    Date:{" "}
                    <span className="font-medium">
                      {formatDateReverse(selectedBill.invoiceDate)}
                    </span>
                  </h3>
                </div>
              </div>

              <div className="font-medium mb-4 text-left capitalize">
                <h4 className="text-sm"> # 23, SKS Hospital Road,</h4>
                <h4 className="text-sm">Alagapuram, Salem – 4.</h4>
                <h4 className="text-sm">Tamil Nadu 636004</h4>
              </div>

              {/* Patient Info Table */}
              <div className="mb-4 overflow-x-auto">
                <table className="min-w-full border-collapse">
                  <thead className="bg-orange-500 text-white">
                    <tr className="border border-gray-500">
                      <th className="text-left font-semibold py-2 px-4">
                        Patient Information
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Contact Information
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border border-gray-300">
                      <td className="border py-2 px-4">
                        <p>
                          <span className="font-semibold">Patient ID:</span>{" "}
                          {selectedBill?.patientID}
                        </p>
                        <p>
                          <span className="font-semibold">Patient Name:</span>{" "}
                          {selectedBill?.name}
                        </p>
                        <p>
                          <span className="font-semibold">Patient Age:</span>{" "}
                          {selectedBill?.age}
                        </p>
                      </td>
                      <td className="border py-2 px-4">
                        <p>
                          <span className="font-semibold">Phone:</span>{" "}
                          {selectedBill?.contactNo}
                        </p>
                        <p>
                          <span className="font-semibold">Address:</span>{" "}
                          {selectedBill?.address}
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Rehab Bill Table */}
              <div className="mb-4 overflow-x-auto">
                <h2 className="text-center font-bold text-2xl mb-2">
                  Rehab Bill
                </h2>
                <table className="min-w-full border-collapse">
                  <thead className="bg-orange-500 text-white">
                    <tr className="border border-gray-500">
                      <th className="text-left font-semibold py-2 px-4">
                        Diagnosis
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Total Amount
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Discount
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Advance Paid
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Balance
                      </th>
                      <th className="text-left font-semibold py-2 px-4">
                        Treatment Done
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border border-gray-300">
                      <td className="border py-2 px-4">
                        {selectedBill?.diagnosis}
                      </td>
                      <td className="border py-2 px-4">
                        ₹ {selectedBill?.totalAmount}
                      </td>
                      <td className="border py-2 px-4">
                        {selectedBill?.discount}%
                      </td>
                      <td className="border py-2 px-4">
                        ₹ {selectedBill?.advancePaid}
                      </td>
                      <td className="border py-2 px-4">
                        ₹ {selectedBill?.balanceAmtPaid}
                      </td>
                      <td className="border py-2 px-4">
                        {selectedBill?.treatmentDone}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-red-500 text-center">
                This report is electronically generated and does not require a
                signature
              </p>
            </div>

            {/* Download Button */}
            <div className="text-right mt-4">
              <button
                onClick={handlePrint}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500"
              >
                Download / Print
              </button>
            </div>
          </div>
        ) : (
          <p>No data selected.</p>
        )}
      </Modal>
    </div>
  );
};

export default RehabBills;
