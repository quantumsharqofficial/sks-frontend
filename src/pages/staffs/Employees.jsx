import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { Table, Input, Button, Space } from "antd";
import { useEffect } from "react";
import Axios from "../../utils/Axios";

const Employees = () => {
  const navigate = useNavigate();

  // ✅ Dummy Data
  const [employeeData, setEmployeeData] = useState([]);

  const fetchEmployees = async () => {
    try {
      const response = await Axios.get("/employee/get-all");
      const data = Array.isArray(response?.data?.data)
        ? response.data.data
        : [];
      console.log(data);
      setEmployeeData(data);
    } catch (error) {
      console.error("Error fetching employee data:", error);
      setEmployeeData([]);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const [globalFilter, setGlobalFilter] = useState("");

  // ✅ Delete (Dummy)
  const handleDelete = (id) => {
    const filtered = employeeData.filter((emp) => emp.employee_ID !== id);
    setEmployeeData(filtered);
  };

  // ✅ Navigate Edit
  const handleEdit = (rowData) => {
    navigate(`/addnewemployee/${rowData?.employee_ID}`);
  };

  // ✅ Add New
  const handleAddEmployee = () => {
    navigate("/addnewemployee");
  };

  // ✅ Columns
  const columns = [
    {
      title: "S.No",
      key: "sno",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Employee ID",
      dataIndex: "employee_ID",
      key: "employee_ID",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    // {
    //   title: "Address",
    //   dataIndex: "address",
    //   key: "address",
    // },
    // {
    //   title: "Status",
    //   dataIndex: "status",
    //   key: "status",
    //   render: (status) => (
    //     <span
    //       style={{
    //         color: status === "Active" ? "#52c41a" : "#ff4d4f",
    //         fontWeight: "500",
    //       }}
    //     >
    //       {status}
    //     </span>
    //   ),
    // },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<Icon icon="mdi:pencil-outline" />}
            onClick={() => handleEdit(record)}
          />
          <Button
            danger
            icon={<Icon icon="mdi:delete-outline" />}
            onClick={() => handleDelete(record.employee_ID)}
          />
        </Space>
      ),
    },
  ];

  // ✅ Search Filter
  const filteredData = employeeData.filter(
    (emp) =>
      emp.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
      emp.employee_ID.toLowerCase().includes(globalFilter.toLowerCase()),
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Icon
          icon="mdi:account-group-outline"
          className="text-3xl text-[#19A0AD]"
        />
        <h2 className="text-2xl font-semibold text-gray-800 ml-2">Employees</h2>
      </div>

      {/* Search + Add */}
      <div className="flex flex-wrap gap-3 mb-4">
        <Input
          placeholder="Search by name or ID"
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          style={{ width: 250 }}
        />
        <Button
          type="primary"
          icon={<Icon icon="mdi:plus-circle-outline" />}
          onClick={handleAddEmployee}
        >
          Add Employee
        </Button>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="employee_ID"
        pagination={{ pageSize: 10 }}
        bordered
      />
    </div>
  );
};

export default Employees;
