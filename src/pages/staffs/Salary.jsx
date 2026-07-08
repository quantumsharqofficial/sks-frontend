import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import * as XLSX from "xlsx";
import {
  Button,
  Input,
  Table,
  Modal,
  Form,
  DatePicker,
  InputNumber,
  message,
} from "antd";
import Axios from "../../utils/Axios";
import dayjs from "dayjs";

function Salary() {
  const [salaryData, setSalaryData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [daysInMonth, setDaysInMonth] = useState(null);
  const [totalAmount, setTotalAmount] = useState(0);
  const [expenditures, setExpenditures] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [form] = Form.useForm();
  const [editExpenditure, setEditExpenditure] = useState(null);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  console.log(salaryData)
  // ✅ Load current month
  useEffect(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, "0");
    setSelectedMonth(`${year}-${month}`);
    setDaysInMonth(new Date(year, month, 0).getDate());
  }, []);

  // ✅ Fetch Expenditures
  const fetchExpenditures = async () => {
    const [year, month] = selectedMonth.split("-");
    if (!year || !month) return;
    try {
      const response = await Axios.get(
        `/expenditures/get-month/${year}/${month}`
      );
      setExpenditures(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ Fetch Salaries
  useEffect(() => {
    if (!selectedMonth) return;
    const [year, month] = selectedMonth.split("-");
    const fetchSalaries = async () => {
      try {
        const response = await Axios.get(
          `/salary/salaries/${year}/${month}`
        );
        setSalaryData(response.data);
      } catch (error) {
        console.error("Error fetching salaries:", error);
        setSalaryData([]);
      }
    };
    fetchSalaries();
    fetchExpenditures();
  }, [selectedMonth]);

  const filterSalaries = () =>
    salaryData.filter(
      (s) =>
        searchQuery === "" ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.employee_ID.includes(searchQuery)
    );

  const handleSalary = (s) => {
    if (s.present === daysInMonth || s.present === daysInMonth - 1)
      return s.baseSalary;
    const perDay = s.baseSalary / daysInMonth;
    return Math.round((s.present) * perDay);
  };

  useEffect(() => {
    const total = filterSalaries().reduce((sum, s) => sum + handleSalary(s), 0);
    setTotalAmount(total);
  }, [salaryData, daysInMonth, searchQuery]);

  const handleMonthChange = (e) => {
    const val = e.target.value;
    setSelectedMonth(val);
    const [year, month] = val.split("-");
    console.log(year, month);
    setDaysInMonth(new Date(year, month, 0).getDate());
  };

  // ✅ Add or Edit Expenditure
  const handleSubmit = async (values) => {
    const payload = {
      expenditure: values.expenditure,
      date: values.date.format("YYYY-MM-DD"),
      amount: parseFloat(values.amount),
    };
    try {
      if (editExpenditure) {
        await Axios.patch(
          `/expenditures/update/${editExpenditure.id}`,
          payload
        );
        message.success("Expenditure updated successfully!");
      } else {
        await Axios.post("/expenditures/new", payload);
        message.success("Expenditure added successfully!");
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditExpenditure(null);
      fetchExpenditures();
    } catch (error) {
      message.error("Error saving expenditure");
    }
  };

  const handleDelete = async () => {
    try {
      await Axios.delete(`/expenditures/delete/${editExpenditure.id}`);
      message.success("Expenditure deleted successfully!");
      setIsDeleteOpen(false);
      fetchExpenditures();
    } catch (error) {
      message.error("Error deleting expenditure");
    }
  };

  const exportToExcel = () => {
    const filteredSalaryData = filterSalaries();
    const totalSalary = filteredSalaryData.reduce(
      (sum, s) => sum + handleSalary(s),
      0
    );
    const formattedSalaryData = filteredSalaryData.map((s) => ({
      Name: s.name,
      "Employee ID": s.employee_ID,
      Year: s.year,
      Month: months[s.month - 1],
      "Base Salary": s.baseSalary,
      Present: s.present,
      "Month Salary": handleSalary(s),
    }));
    formattedSalaryData.push({
      Name: "Total",
      "Employee ID": "-",
      Year: "-",
      Month: "-",
      "Base Salary": "-",
      Present: "-",
      "Month Salary": totalSalary,
    });

    const totalExpenditure = expenditures.reduce((sum, e) => sum + e.amount, 0);
    const formattedExpenditureData = expenditures.map((e) => ({
      Expenditure: e.expenditure,
      Date: new Date(e.date).toLocaleDateString(),
      Amount: e.amount,
    }));
    formattedExpenditureData.push({
      Expenditure: "Total",
      Date: "-",
      Amount: totalExpenditure,
    });

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(formattedSalaryData),
      "Salary Records"
    );
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.json_to_sheet(formattedExpenditureData),
      "Expenditure Records"
    );
    XLSX.writeFile(wb, `Records_${selectedMonth}.xlsx`);
  };

  // ✅ Table columns
  const salaryColumns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Employee ID", dataIndex: "employee_ID", key: "employee_ID" },
    { title: "Year", dataIndex: "year", key: "year" },
    { title: "Month", render: (_, r) => months[r.month - 1], key: "month" },
    { title: "Base Salary", dataIndex: "baseSalary", key: "baseSalary" },
    { title: "Present", dataIndex: "present", key: "present" },
    {
      title: "Month Salary",
      render: (_, r) => handleSalary(r),
      key: "monthSalary",
    },
  ];

  const expenditureColumns = [
    {
      title: "Date",
      render: (_, r) => new Date(r.date).toLocaleDateString(),
      key: "date",
    },
    { title: "Expenditure", dataIndex: "expenditure", key: "expenditure" },
    {
      title: "Amount (₹)",
      render: (_, r) => `₹${r.amount.toLocaleString()}`,
      key: "amount",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button
            icon={<Icon icon="mdi:pencil-outline" />}
            onClick={() => {
              setEditExpenditure(record);
              form.setFieldsValue({
                expenditure: record.expenditure,
                date: dayjs(record.date),
                amount: record.amount,
              });
              setIsModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Button
            danger
            icon={<Icon icon="mdi:delete-outline" />}
            onClick={() => {
              setEditExpenditure(record);
              setIsDeleteOpen(true);
            }}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Icon icon="mdi:account-cash" className="text-3xl text-[#19A0AD]" />
        <h2 className="text-2xl font-semibold text-gray-800">Salary Records</h2>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-4">
        <Input
          placeholder="Search by name or ID"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: 220 }}
        />
        <input
          type="month"
          className="border rounded-md px-3 py-2"
          value={selectedMonth}
          onChange={handleMonthChange}
        />
        {daysInMonth && (
          <span className="text-green-600 font-medium">
            Total Days: {daysInMonth}
          </span>
        )}
        <Button
          type="primary"
          icon={<Icon icon="mdi:file-excel" />}
          onClick={exportToExcel}
        >
          Export Excel
        </Button>
      </div>

      {/* Salary Table */}
      <Table
        columns={salaryColumns}
        dataSource={filterSalaries()}
        pagination={false}
        rowKey="employee_ID"
        footer={() => (
          <div className="text-end font-semibold text-lg text-yellow-600">
            Total: ₹{totalAmount.toLocaleString()}
          </div>
        )}
      />

      {/* Expenditure Table */}
      <div className="mt-10 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          <Icon icon="mdi:cash-multiple" /> Expenditure Table
        </h2>
        <Button
          type="primary"
          icon={<Icon icon="mdi:plus-circle-outline" />}
          onClick={() => {
            setIsModalOpen(true);
            form.resetFields();
            setEditExpenditure(null);
          }}
        >
          Add Expenditure
        </Button>
      </div>

      <Table
        columns={expenditureColumns}
        dataSource={expenditures}
        pagination={false}
        rowKey="id"
        footer={() => (
          <div className="text-end font-semibold text-blue-700">
            Total: ₹
            {expenditures
              .reduce((sum, e) => sum + e.amount, 0)
              .toLocaleString()}
          </div>
        )}
        className="mt-4"
      />

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        title={editExpenditure ? "Edit Expenditure" : "Add Expenditure"}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Expenditure"
            name="expenditure"
            rules={[{ required: true, message: "Enter expenditure name" }]}
          >
            <Input placeholder="Expenditure name" />
          </Form.Item>
          <Form.Item
            label="Date"
            name="date"
            rules={[{ required: true, message: "Select a date" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Enter amount" }]}
          >
            <InputNumber style={{ width: "100%" }} min={0} />
          </Form.Item>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              {editExpenditure ? "Update" : "Submit"}
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Delete Confirmation */}
      <Modal
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        title="Confirm Deletion"
        onOk={handleDelete}
        okText="Delete"
        okButtonProps={{ danger: true }}
      >
        <p>Are you sure you want to delete this expenditure?</p>
        <p className="font-medium">
          {editExpenditure?.expenditure} - ₹
          {editExpenditure?.amount?.toLocaleString()}
        </p>
      </Modal>
    </div>
  );
}

export default Salary;
