// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import { Icon } from "@iconify/react";
// import Axios from "../../utils/Axios";

// const BillForm = ({ patientDetails }) => {
//   const { id } = useParams();
//   const [totalAmount, setTotalAmount] = useState("");
//   const [discount, setDiscount] = useState("");
//   const [sittings, setSittings] = useState([{ date: "", sittingAmount: "" }]);
//   const [diagnosis, setDiagnosis] = useState("");
//   const [treatment, setTreatment] = useState("");
//   const [billDetails, setBillDetails] = useState({});

//   const calculateDiscountedAmount = () => {
//     const discountAmount = (totalAmount * discount) / 100;
//     const finalAmount = totalAmount - discountAmount;
//     return finalAmount;
//   };

//   const calculateBalanceAmount = () => {
//     const finalAmount = calculateDiscountedAmount();
//     const totalPaid = sittings.reduce(
//       (sum, sitting) => sum + (Number(sitting.sittingAmount) || 0),
//       0
//     );
//     return finalAmount - totalPaid;
//   };

//   const handleSittingChange = (index, field, value) => {
//     const newSittings = [...sittings];
//     newSittings[index][field] = value;
//     setSittings(newSittings);
//   };

//   const addSitting = () => {
//     setSittings([...sittings, { date: "", sittingAmount: "" }]);
//   };

//   const removeSitting = (index) => {
//     const newSittings = sittings.filter((_, i) => i !== index);
//     setSittings(newSittings);
//   };

//   const getBillsByPatient = async () => {
//     try {
//       if (!id) {
//         console.log("Patient ID is undefined");
//         return;
//       }
//       const response = await Axios.get(`/newbill/patient/${id}`);
//       setBillDetails(response.data.response || {});
//       console.log(response.data.response);
//       if (response.data.response) {
//         const latestBill = response.data.response;
//         setTotalAmount(latestBill.totalAmount || "");
//         setDiscount(latestBill.discount || "");
//         setDiagnosis(latestBill.Diagnosis || "");
//         setTreatment(latestBill.treatmentDone || "");
//         if (latestBill.sittings && latestBill.sittings.length > 0) {
//           setSittings(
//             latestBill.sittings.map((sitting) => ({
//               date: sitting.date || "",
//               sittingAmount: sitting.sittingAmount || "",
//             }))
//           );
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching bills:", error);
//     }
//   };

//   const handleGenerate = async () => {
//     const payload = {
//       patientID: id,
//       name: patientDetails.name,
//       age: patientDetails.age,
//       ContactNo: patientDetails.contactNo,
//       address: patientDetails.address,
//       Diagnosis: diagnosis,
//       totalAmount: totalAmount,
//       discount: discount,
//       balanceAmount: calculateBalanceAmount(),
//       treatmentDone: treatment,
//       sittings: sittings.map((sitting) => ({
//         date: sitting.date,
//         sittingAmount: sitting.sittingAmount,
//       })),
//     };

//     try {
//       const response = await Axios.post("/newbill/new", payload);
//       console.log(response);
//       toast.success("Bill generated successfully");
//     } catch (error) {
//       toast.error("Something went wrong");
//       console.log(error);
//     }
//   };

//   const handleEdit = async () => {
//     const payload = {
//       billID: billDetails.billID,
//       sittings: sittings,
//       balanceAmount: calculateBalanceAmount(),
//     };
//     console.log(payload, "payload");
//     try {
//       const response = await Axios.patch("/newbill/edit", payload);
//       console.log(response);
//       toast.success("Bill updated successfully");
//     } catch (error) {
//       toast.error("Something went wrong! Please try again.");
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getBillsByPatient();
//   }, [id]);

//   return (
//     <div>
//       <div>
//         <h2 className="text-xl font-bold text-gray-800 border-b pb-3 mb-3">
//           Payment Details
//         </h2>

//         <div className="flex flex-col gap-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <div className="flex flex-col gap-2">
//               <label
//                 htmlFor="totalAmount"
//                 className="text-sm font-medium text-gray-700"
//               >
//                 Total Amount
//               </label>
//               <input
//                 type="number"
//                 min={0}
//                 id="totalAmount"
//                 value={totalAmount}
//                 onChange={(e) => setTotalAmount(Number(e.target.value) || "")}
//                 className="w-full p-2 border border-gray-300 rounded-md"
//               />
//             </div>

//             <div className="flex flex-col gap-2">
//               <label
//                 htmlFor="discount"
//                 className="text-sm font-medium text-gray-700"
//               >
//                 Discount %
//               </label>
//               <input
//                 type="number"
//                 min={0}
//                 max={100}
//                 id="discount"
//                 value={discount}
//                 onChange={(e) => setDiscount(Number(e.target.value) || "")}
//                 className="w-full p-2 border border-gray-300 rounded-md"
//               />
//             </div>

//             <div className="flex flex-col gap-2">
//               <label className="text-sm font-medium text-gray-700">
//                 Payment Sittings
//               </label>
//               <div className="flex flex-col gap-2">
//                 {sittings.map((sitting, index) => (
//                   <div key={index} className="flex gap-2">
//                     <input
//                       type="date"
//                       value={sitting.date}
//                       onChange={(e) =>
//                         handleSittingChange(index, "date", e.target.value)
//                       }
//                       className="w-1/2 p-2 border border-gray-300 rounded-md"
//                     />
//                     <input
//                       type="number"
//                       min={0}
//                       value={sitting.sittingAmount}
//                       onChange={(e) =>
//                         handleSittingChange(
//                           index,
//                           "sittingAmount",
//                           e.target.value
//                         )
//                       }
//                       placeholder="Amount"
//                       className="w-1/2 p-2 border border-gray-300 rounded-md"
//                     />
//                     <button
//                       onClick={() => removeSitting(index)}
//                       className="px-2 py-1 bg-red-500 text-white rounded-md"
//                     >
//                       <Icon
//                         icon="fa7-regular:trash-alt"
//                         width="24"
//                         height="24"
//                       />
//                     </button>
//                   </div>
//                 ))}
//                 <button
//                   onClick={addSitting}
//                   className="bg-blue-500 text-white p-2 rounded-md w-fit"
//                 >
//                   Add Amount
//                 </button>
//               </div>
//             </div>

//             <div className="flex flex-col gap-2">
//               <label
//                 htmlFor="balanceAmount"
//                 className="text-sm font-medium text-gray-700"
//               >
//                 Balance Amount (Rs.)
//               </label>
//               <input
//                 type="number"
//                 min={0}
//                 id="balanceAmount"
//                 value={calculateBalanceAmount()}
//                 readOnly
//                 className="w-full p-2 border border-gray-300 rounded-md bg-gray-50"
//               />
//             </div>

//             <div className="flex flex-col gap-2">
//               <label
//                 htmlFor="diagnosis"
//                 className="text-sm font-medium text-gray-700"
//               >
//                 Diagnosis
//               </label>
//               <input
//                 type="text"
//                 id="diagnosis"
//                 value={diagnosis}
//                 onChange={(e) => setDiagnosis(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded-md"
//               />
//             </div>

//             <div className="flex flex-col gap-2">
//               <label
//                 htmlFor="treatment"
//                 className="text-sm font-medium text-gray-700"
//               >
//                 Treatment done
//               </label>
//               <input
//                 type="text"
//                 id="treatment"
//                 value={treatment}
//                 onChange={(e) => setTreatment(e.target.value)}
//                 className="w-full p-2 border border-gray-300 rounded-md"
//               />
//             </div>
//           </div>
//           {billDetails.billID ? (
//             <button
//               onClick={handleEdit}
//               className="bg-red-600 text-white p-2 w-fit rounded-lg hover:bg-red-700 transition duration-200"
//             >
//               Update Bill
//             </button>
//           ) : (
//             <button
//               onClick={handleGenerate}
//               className="bg-green-600 text-white p-2 w-fit rounded-lg hover:bg-green-700 transition duration-200"
//             >
//               Generate Bill
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BillForm;
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Icon } from "@iconify/react";
import Axios from "../../utils/Axios";

const BillForm = ({ patientDetails }) => {
  const { id } = useParams();

  const [allBills, setAllBills] = useState([]);
  const [selectedBillIndex, setSelectedBillIndex] = useState(null);

  const [totalAmount, setTotalAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [sittings, setSittings] = useState([{ date: "", sittingAmount: "" }]);
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [billDetails, setBillDetails] = useState({});

  /** 📌 Auto Calculations */
  const calculateDiscountedAmount = () => {
    const discountAmount = (totalAmount * discount) / 100;
    return totalAmount - discountAmount;
  };

  const calculateBalanceAmount = () => {
    const finalAmount = calculateDiscountedAmount();
    const totalPaid = sittings.reduce(
      (sum, s) => sum + (Number(s.sittingAmount) || 0),
      0
    );
    return finalAmount - totalPaid;
  };

  /** 📌 Sitting handlers */
  const handleSittingChange = (index, field, value) => {
    const newSittings = [...sittings];
    newSittings[index][field] = value;
    setSittings(newSittings);
  };

  const addSitting = () => {
    setSittings([...sittings, { date: "", sittingAmount: "" }]);
  };

  const removeSitting = (index) => {
    setSittings(sittings.filter((_, i) => i !== index));
  };

  /** 📌 Fetch ALL Bills */
  const getBillsByPatient = async () => {
    try {
      const response = await Axios.get(`/newbill/get-all-bills/patient/${id}`);
      const bills = response.data.response || [];

      setAllBills(bills);

      if (bills.length > 0) {
        loadBillToForm(0, bills); // load first bill
      }
    } catch (error) {
      console.error("Error fetching bills:", error);
    }
  };

  /** 📌 Load selected bill into form */
  const loadBillToForm = (index, bills = allBills) => {
    const bill = bills[index];
    setSelectedBillIndex(index);
    setBillDetails(bill);

    setTotalAmount(bill.totalAmount || "");
    setDiscount(bill.discount || "");
    setDiagnosis(bill.Diagnosis || "");
    setTreatment(bill.treatmentDone || "");

    setSittings(
      bill.sittings?.length
        ? bill.sittings.map((s) => ({
            date: s.date || "",
            sittingAmount: s.sittingAmount || "",
          }))
        : [{ date: "", sittingAmount: "" }]
    );
  };

  /** 📌 Reset form for NEW BILL */
  const resetFormForNewBill = () => {
    setSelectedBillIndex(null);
    setBillDetails({});
    setTotalAmount("");
    setDiscount("");
    setDiagnosis("");
    setTreatment("");
    setSittings([{ date: "", sittingAmount: "" }]);
  };

  /** 📌 Create new bill */
  const handleGenerate = async () => {
    const payload = {
      patientID: id,
      name: patientDetails.name,
      age: patientDetails.age,
      ContactNo: patientDetails.contactNo,
      address: patientDetails.address,
      Diagnosis: diagnosis,
      totalAmount,
      discount,
      balanceAmount: calculateBalanceAmount(),
      treatmentDone: treatment,
      sittings: sittings.map((s) => ({
        date: s.date,
        sittingAmount: s.sittingAmount,
      })),
    };

    try {
      await Axios.post("/newbill/new", payload);
      toast.success("Bill generated successfully!");
      getBillsByPatient();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  /** 📌 Update selected bill only */
  const handleEdit = async () => {
    const bill = allBills[selectedBillIndex];

    const payload = {
      billID: bill.billID,
      sittings,
      balanceAmount: calculateBalanceAmount(),
      Diagnosis: diagnosis,
      totalAmount,
      discount,
      treatmentDone: treatment,
    };

    try {
      await Axios.patch("/newbill/edit", payload);
      toast.success("Bill updated successfully!");
      getBillsByPatient();
    } catch (err) {
      toast.error("Something went wrong!");
    }
  };

  /** 📌 Fetch on load */
  useEffect(() => {
    if (id) getBillsByPatient();
  }, [id]);

  return (
    <div className="p-4">
      {/* 🔹 CREATE NEW BILL BUTTON */}
      <button
        onClick={resetFormForNewBill}
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        + Create New Bill
      </button>

      {/* 🔽 Dropdown to select existing bills */}
      {allBills.length > 0 && (
        <div className="mb-4">
          <label className="font-medium">Select Bill</label>
          <select
            className="p-2 border rounded w-full"
            value={selectedBillIndex ?? ""}
            onChange={(e) => {
              const val = e.target.value;
              if (val === "") resetFormForNewBill();
              else loadBillToForm(Number(val));
            }}
          >
            <option value="">-- Create New Bill --</option>
            {allBills.map((bill, index) => (
              <option key={bill.billID} value={index}>
                {bill.billID} — {new Date(bill.createdAt).toLocaleDateString()}
              </option>
            ))}
          </select>
        </div>
      )}

      <h2 className="text-xl font-bold text-gray-800 border-b pb-3 mb-3">
        Payment Details
      </h2>

      <div className="flex flex-col gap-4">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Amount */}
          <div className="flex flex-col">
            <label>Total Amount</label>
            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(Number(e.target.value) || "")}
              className="border p-2 rounded"
            />
          </div>

          {/* Discount */}
          <div className="flex flex-col">
            <label>Discount %</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value) || "")}
              className="border p-2 rounded"
            />
          </div>

          {/* Sittings */}
          <div className="flex flex-col">
            <label>Payment Sittings</label>

            {sittings.map((sit, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="date"
                  value={sit.date}
                  onChange={(e) =>
                    handleSittingChange(index, "date", e.target.value)
                  }
                  className="border p-2 rounded w-1/2"
                />
                <input
                  type="number"
                  value={sit.sittingAmount}
                  onChange={(e) =>
                    handleSittingChange(index, "sittingAmount", e.target.value)
                  }
                  className="border p-2 rounded w-1/2"
                  placeholder="Amount"
                />

                {sittings.length > 1 && (
                  <button
                    onClick={() => removeSitting(index)}
                    className="bg-red-500 text-white px-2 rounded"
                  >
                    <Icon icon="fa7-regular:trash-alt" width={20} />
                  </button>
                )}
              </div>
            ))}

            <button
              onClick={addSitting}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Add Amount
            </button>
          </div>

          {/* Balance Amount */}
          <div className="flex flex-col">
            <label>Balance Amount (Rs.)</label>
            <input
              readOnly
              value={calculateBalanceAmount()}
              className="border p-2 rounded bg-gray-100"
            />
          </div>

          {/* Diagnosis */}
          <div className="flex flex-col">
            <label>Diagnosis</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="border p-2 rounded"
            />
          </div>

          {/* Treatment */}
          <div className="flex flex-col">
            <label>Treatment Done</label>
            <input
              type="text"
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              className="border p-2 rounded"
            />
          </div>
        </div>

        {/* Action Button */}
        {selectedBillIndex !== null ? (
          <button
            onClick={handleEdit}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Update Bill
          </button>
        ) : (
          <button
            onClick={handleGenerate}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Generate Bill
          </button>
        )}
      </div>
    </div>
  );
};

export default BillForm;
