// import React, { useEffect, useRef, useState } from "react";
// import logo from "../../assets/logo/logo-transparent.png";
// import { useReactToPrint } from "react-to-print";
// import { useParams } from "react-router-dom";
// import Axios from "../../utils/Axios";
// import { Icon } from "@iconify/react";

// const BillView = ({ patientDetails }) => {
//   const componentRef = useRef();
//   const { id } = useParams();
//   const [billDetails, setBillDetails] = useState(null);

//   const getBillsByPatient = async () => {
//     try {
//       const response = await Axios.get(`/newbill/patient/${id}`);
//       setBillDetails(response.data.response);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handlePrint = useReactToPrint({
//     contentRef: componentRef,

//     onBeforeGetContent: () => {
//       if (!selectedBill) {
//         alert("There is nothing to print");
//         return Promise.reject();
//       }
//       return Promise.resolve();
//     },
//     //   pageStyle: `
//     //   @page {
//     //     margin: 10mm;
//     //   }
//     // `,
//   });

//   const formatDate = (date) => {
//     const d = new Date(date);
//     const day = d.getDate().toString().padStart(2, "0");
//     const month = (d.getMonth() + 1).toString().padStart(2, "0");
//     const year = d.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   useEffect(() => {
//     getBillsByPatient();
//   }, [id]);

//   return (
//     <div className="max-w-6xl mx-auto">
//       <div className="relative bg-white rounded-lg shadow p-4">
//         <button
//           onClick={handlePrint}
//           className="absolute top-2 right-2 p-2 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200"
//         >
//           <Icon
//             icon="solar:download-broken"
//             width="24"
//             height="24"
//             className="animate-bounce"
//           />
//         </button>

//         <div ref={componentRef} className="p-2 w-full">
//           <div className="flex flex-col">
//             <div className="flex flex-row gap-4 w-full">
//               <div className="flex flex-col w-full">
//                 <div className="flex flex-row items-center gap-2">
//                   <img
//                     src={logo}
//                     alt="logo"
//                     className="h-16 md:h-36 w-auto object-contain"
//                   />
//                 </div>
//                 <div className="mt-4 text-[#1E1E1E]">
//                   <p className="text-xs md:text-sm font-semibold tracking-wide leading-relaxed text-left capitalize">
//                     109, Kamatchi Amman koil street,
//                     <br />
//                     Pondicherry-1.
//                     <br />
//                     9486114137 , 7010540539
//                   </p>
//                 </div>
//               </div>

//               <div className="text-left w-full">
//                 <h1 className="text-sm md:text-base font-semibold text-black">
//                   Bill No:{" "}
//                   <span className="text-sm md:text-base font-medium">
//                     {billDetails?.billID}
//                   </span>
//                 </h1>

//                 <h1 className="text-sm md:text-base font-semibold text-black">
//                   Date:{" "}
//                   <span className="text-sm md:text-base font-medium">
//                     {billDetails?.updatedAt
//                       ? new Date(billDetails.updatedAt).toLocaleDateString(
//                           "en-GB",
//                           {
//                             day: "2-digit",
//                             month: "2-digit",
//                             year: "numeric",
//                           }
//                         )
//                       : ""}
//                   </span>
//                 </h1>
//               </div>
//             </div>
//             <div className="flex flex-col min-h-[65vh] items-center">
//               <div className="flex justify-between items-center mt-4 w-full overflow-x-auto">
//                 <table className="border-2 w-full border-[#B9B9B9] min-w-[600px]">
//                   <thead className="bg-orange-500  font-semibold w-full">
//                     <tr className="text-white">
//                       <td className="px-2 md:px-4 py-2 ">
//                         Patient Information
//                       </td>
//                       <td className="px-2 md:px-4 py-2">
//                         Patient Contact Information
//                       </td>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr className="p-0 text-black">
//                       <td className="border-r-2 border-[#B9B9B9] w-1/2 px-2 md:px-4">
//                         <div className="flex flex-col min-h-[100px] justify-start items-start">
//                           <p className="flex flex-row text-sm md:text-base">
//                             <span className="font-semibold text-nowrap">
//                               Patient ID
//                             </span>
//                             : {patientDetails?.patientID}
//                           </p>
//                           <p className="flex flex-row text-sm md:text-base">
//                             <span className="font-semibold capitalize">
//                               Name
//                             </span>
//                             : {patientDetails?.name}
//                           </p>
//                           <p className="flex flex-row text-sm md:text-base">
//                             <span className="font-semibold"> Age</span>:{" "}
//                             {patientDetails?.age}
//                           </p>
//                         </div>
//                       </td>
//                       <td className="border-l-2 border-[#B9B9B9] w-1/2 px-2 md:px-4">
//                         <div className="flex flex-col min-h-[100px] justify-start items-start">
//                           <p className="flex flex-row text-sm md:text-base">
//                             <span className="font-semibold">Phone Number</span>:{" "}
//                             {patientDetails?.contactNo}
//                           </p>
//                           <p className="flex flex-row text-sm md:text-base">
//                             <span className="font-semibold">Address</span>:{" "}
//                             {patientDetails?.address}
//                           </p>
//                         </div>
//                       </td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>
//               <div className="flex flex-col justify-between items-center mt-4 w-full">
//                 <h1
//                   className="font-semibold text-lg md:text-xl text-black mb-4 uppercase"
//                   aria-label="Bill details section heading"
//                 >
//                   Bill
//                 </h1>
//                 <div className="w-full overflow-x-auto">
//                   <table className="w-full border-2 text-black border-[#B9B9B9] table-auto">
//                     <thead className="bg-orange-500 text-white font-semibold w-full">
//                       <tr className="text-center">
//                         <td className="px-2 py-2 border-r-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Diagnosis
//                         </td>
//                         <td className="px-2 py-2 border-x-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Total Amount
//                         </td>
//                         <td className="px-2 py-2 border-x-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Discount
//                         </td>
//                         <td className="px-2 py-2 border-x-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Date
//                         </td>
//                         <td className="px-2 py-2 border-x-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Amount Paid
//                         </td>
//                         <td className="px-2 py-2 border-x-2 border-[#B9B9B9] text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Balance Amount
//                         </td>
//                         <td className="px-2 py-2 text-xs sm:text-sm md:text-base whitespace-nowrap">
//                           Treatment Done
//                         </td>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {billDetails ? (
//                         <tr className="border-b border-[#B9B9B9]">
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] capitalize text-center text-xs sm:text-sm md:text-base">
//                             {billDetails.Diagnosis}
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] text-center text-xs sm:text-sm md:text-base whitespace-nowrap">
//                             ₹ {billDetails.totalAmount}
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] capitalize text-center text-xs sm:text-sm md:text-base whitespace-nowrap">
//                             {billDetails.discount || 0}%
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] text-center text-xs sm:text-sm md:text-base">
//                             <div className="flex flex-col gap-1">
//                               {billDetails.sittings.map((sitting, index) => (
//                                 <p key={index} className="whitespace-nowrap">
//                                   {formatDate(sitting.date)}
//                                 </p>
//                               ))}
//                             </div>
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] text-center text-xs sm:text-sm md:text-base">
//                             <div className="flex flex-col gap-1">
//                               {billDetails.sittings.map((sitting, index) => (
//                                 <p key={index} className="whitespace-nowrap">
//                                   ₹{sitting.sittingAmount}
//                                 </p>
//                               ))}
//                             </div>
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] text-center text-xs sm:text-sm md:text-base whitespace-nowrap">
//                             ₹ {billDetails.balanceAmount}
//                           </td>
//                           <td className="p-2 text-black border-2 border-[#B9B9B9] capitalize text-center text-xs sm:text-sm md:text-base">
//                             {billDetails.treatmentDone}
//                           </td>
//                         </tr>
//                       ) : (
//                         <tr>
//                           <td
//                             colSpan="7"
//                             className="p-3 text-center text-black text-xs sm:text-sm md:text-base"
//                           >
//                             No details available
//                           </td>
//                         </tr>
//                       )}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//               <h1 className="text-center mt-1 text-xs md:text-sm text-red-500 font-semibold my-4">
//                 This report is electronically generated and does not require a
//                 signature
//               </h1>
//             </div>
//           </div>
//           <div className="mt-1 text-xs md:text-sm flex w-full flex-col gap-2">
//             <div className="bg-orange-500 text-white max-sm:gap-2 py-3 px-4 flex justify-between items-center w-full max-sm:rounded-none max-sm:flex-col">
//               {/* <div className="flex items-center max-sm:w-full max-sm:gap-2 max-sm:items-start">
//               <CiMail className="mr-1 max-sm:hidden" size={25} />
//               <p>-</p>
//             </div>
//             <span className="max-sm:hidden">|</span> */}
//               <div className="flex items-center max-sm:w-full max-sm:gap-2 max-sm:items-start">
//                 <Icon icon="solar:call-chat-broken" width="24" height="24" />
//                 <p>9486114137 , 7010540539</p>
//               </div>
//               <span className="max-sm:hidden">|</span>
//               <div className="flex items-center max-sm:w-full max-sm:gap-2 max-sm:items-start">
//                 <Icon icon="solar:point-on-map-broken" width="24" height="24" />
//                 <p>Pondicherry</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BillView;

import React, { useEffect, useRef, useState } from "react";
import logo from "../../assets/logo/logo-transparent.png";
import { useReactToPrint } from "react-to-print";
import { useParams } from "react-router-dom";
import Axios from "../../utils/Axios";
import { Icon } from "@iconify/react";

const BillView = ({ patientDetails, patientIdProp }) => {
  const componentRef = useRef();
  const { id } = useParams();
  const actualId = patientIdProp || id;
  const [allBills, setAllBills] = useState([]);
  const [selectedBillIndex, setSelectedBillIndex] = useState(null);

  const selectedBill =
    selectedBillIndex !== null ? allBills[selectedBillIndex] : null;

  const getBillsByPatient = async () => {
    try {
      if (!actualId) return;
      const response = await Axios.get(`/newbill/get-all-bills/patient/${actualId}`);
      const bills = response.data.response || [];

      setAllBills(bills);

      if (bills.length > 0) {
        setSelectedBillIndex(0); // Load first bill by default
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    onBeforeGetContent: () => {
      if (!selectedBill) {
        alert("No bill selected to print");
        return Promise.reject();
      }
      return Promise.resolve();
    },
  });

  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    getBillsByPatient();
  }, [actualId]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative bg-white rounded-lg shadow p-4">
        {/* 🔽 BILL SELECT DROPDOWN */}
        {allBills.length > 1 && (
          <div className="mb-4">
            <label className="font-semibold mr-2">Select Bill:</label>
            <select
              className="border p-2 rounded"
              value={selectedBillIndex}
              onChange={(e) => setSelectedBillIndex(Number(e.target.value))}
            >
              {allBills.map((bill, i) => (
                <option key={bill.billID} value={i}>
                  {bill.billID} — {formatDate(bill.updatedAt)}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          onClick={handlePrint}
          className="absolute top-2 right-2 p-2 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:scale-105 transition-all"
        >
          <Icon
            icon="solar:download-broken"
            width="24"
            height="24"
            className="animate-bounce"
          />
        </button>

        <div ref={componentRef} className="p-2 w-full">
          {/* If no bill selected */}
          {!selectedBill ? (
            <p className="text-center text-red-500 font-semibold my-10">
              No bill selected
            </p>
          ) : (
            <>
              {/* --- BILL HEADER --- */}
              <div className="flex flex-col">
                <div className="flex flex-row gap-4 w-full">
                  <div className="flex flex-col w-full">
                    <div className="flex flex-row items-center gap-2">
                      <img
                        src={logo}
                        alt="logo"
                        className="h-16 md:h-36 w-auto object-contain"
                      />
                    </div>
                    <div className="mt-4 text-[#1E1E1E]">
                      <p className="text-xs md:text-sm font-semibold leading-relaxed">
                         # 23, SKS Hospital Road,
                        <br />
                        Alagapuram, Salem – 4.
                        <br />
                        Tamil Nadu 636004
                      </p>
                    </div>
                  </div>

                  <div className="text-left w-full">
                    <h1 className="text-sm md:text-base font-semibold text-black">
                      Bill No: <span>{selectedBill.billID}</span>
                    </h1>
                    <h1 className="text-sm md:text-base font-semibold text-black">
                      Date: <span>{formatDate(selectedBill.updatedAt)}</span>
                    </h1>
                  </div>
                </div>

                {/* PATIENT INFO CARD */}
                <div className="flex justify-between items-center mt-4 w-full overflow-x-auto">
                  <table className="border-2 w-full border-[#B9B9B9] min-w-[600px]">
                    <thead className="bg-orange-500 font-semibold w-full">
                      <tr className="text-white">
                        <td className="px-2 md:px-4 py-2">
                          Patient Information
                        </td>
                        <td className="px-2 md:px-4 py-2">
                          Patient Contact Information
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="p-0 text-black">
                        <td className="border-r-2 border-[#B9B9B9] w-1/2 px-2 md:px-4">
                          <div className="flex flex-col min-h-[100px]">
                            <p>
                              <span className="font-semibold">Patient ID</span>:{" "}
                              {patientDetails?.patientID}
                            </p>
                            <p>
                              <span className="font-semibold">Name</span>:{" "}
                              {patientDetails?.name}
                            </p>
                            <p>
                              <span className="font-semibold">Age</span>:{" "}
                              {patientDetails?.age}
                            </p>
                          </div>
                        </td>
                        <td className="border-l-2 border-[#B9B9B9] w-1/2 px-2 md:px-4">
                          <div className="flex flex-col min-h-[100px]">
                            <p>
                              <span className="font-semibold">Phone</span>:{" "}
                              {patientDetails?.contactNo}
                            </p>
                            <p>
                              <span className="font-semibold">Address</span>:{" "}
                              {patientDetails?.address}
                            </p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* BILL TABLE */}
                <div className="flex flex-col justify-between items-center mt-4 w-full">
                  <h1 className="font-semibold text-lg md:text-xl text-black mb-4 uppercase">
                    Bill
                  </h1>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full border-2 text-black border-[#B9B9B9]">
                      <thead className="bg-orange-500 text-white font-semibold">
                        <tr className="text-center">
                          <td className="px-2 py-2">Diagnosis</td>
                          <td className="px-2 py-2">Total Amount</td>
                          <td className="px-2 py-2">Discount</td>
                          <td className="px-2 py-2">Date</td>
                          <td className="px-2 py-2">Amount Paid</td>
                          <td className="px-2 py-2">Balance</td>
                          <td className="px-2 py-2">Treatment Done</td>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-[#B9B9B9]">
                          <td className="p-2 border-2 text-center">
                            {selectedBill.Diagnosis}
                          </td>
                          <td className="p-2 border-2 text-center">
                            ₹ {selectedBill.totalAmount}
                          </td>
                          <td className="p-2 border-2 text-center">
                            {selectedBill.discount || 0}%
                          </td>

                          <td className="p-2 border-2 text-center">
                            {selectedBill.sittings.map((s, i) => (
                              <p key={i}>{formatDate(s.date)}</p>
                            ))}
                          </td>

                          <td className="p-2 border-2 text-center">
                            {selectedBill.sittings.map((s, i) => (
                              <p key={i}>₹{s.sittingAmount}</p>
                            ))}
                          </td>

                          <td className="p-2 border-2 text-center">
                            ₹ {selectedBill.balanceAmount}
                          </td>
                          <td className="p-2 border-2 text-center">
                            {selectedBill.treatmentDone}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <h1 className="text-center mt-1 text-xs md:text-sm text-red-500 font-semibold my-4">
                  This report is electronically generated and does not require a
                  signature
                </h1>
              </div>
            </>
          )}
        </div>

        <div className="mt-1 text-xs md:text-sm flex w-full flex-col gap-2">
          <div className="bg-orange-500 text-white py-3 px-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Icon icon="solar:call-chat-broken" width="24" height="24" />
              <p>9486114137 , 7010540539</p>
            </div>
            <div className="flex items-center gap-2">
              <Icon icon="solar:point-on-map-broken" width="24" height="24" />
              <p>Pondicherry</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillView;
