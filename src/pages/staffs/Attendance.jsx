import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  Table,
  Input,
  Button,
  Space,
  Modal,
  DatePicker,
  Popconfirm,
  Tag,
} from "antd";
import dayjs from "dayjs";
import Axios from "../../utils/Axios";

const Attendance = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const user = JSON?.parse(sessionStorage?.getItem("user")) || {};
const isConsultant = user?.role === "consultant-physio";
const [isWifiModalOpen, setIsWifiModalOpen] = useState(false);
const [wifiData, setWifiData] = useState(null);
const [isWifiEdit, setIsWifiEdit] = useState(false);
const [wifiForm, setWifiForm] = useState({ username: "", password: "" });
const [attendanceModalOpen, setAttendanceModalOpen] = useState(false);
const [selectedEmployee, setSelectedEmployee] = useState(null);
const [nonClosedData, setNonClosedData] = useState([]);
const [todayAttendance, setTodayAttendance] = useState([]);


  const [settingModelView, setSettingModelView] = useState(false);
  const [facio, setFacio] = useState();
  // ✅ Fetch employee data
  const fetchEmployeeData = async () => {
    try {
      setIsLoading(true);
      const response = await Axios.get("/employee/get-all");
      const data = Array.isArray(response?.data?.data)
        ? response.data.data
        : [];
      setEmployeeData(data);
    } catch (error) {
      console.error("Error fetching employee data:", error);
      setEmployeeData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTodayAttendance = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const res = await Axios.get(`/multi-attendance/find-date/${today}`);
      setTodayAttendance(res.data?.data || []);
    } catch (error) {
      console.error("Error fetching today's attendance:", error);
    }
  };

  useEffect(() => {
    fetchEmployeeData();
    fetchNonClosed();
    fetchTodayAttendance();
  }, []);


  // ✅ Handle Check-In (multi-attendance model)
  const handleCheckIn = async (employee, selectedTime) => {
    try {
      if (!selectedTime) {
        toast.error("Please select a valid time for Check-In.");
        return;
      }
      const currentDate = new Date().toISOString().split("T")[0];

      const checkInDate = dayjs(selectedTime).toDate();

      const checkInData = {
        employeeId: employee?.employee_ID,
        name: employee?.name,
        date: currentDate,
        checkIn: checkInDate,
      };

      await Axios.post("/multi-attendance/manual-checkin", checkInData);

      toast.success(
        `Check-In successful for ${employee?.name} at ${dayjs(selectedTime).format("hh:mm A")}`,
      );
      fetchTodayAttendance();
    } catch (error) {
      if (error.response?.status === 409) {
        toast.error(
          "Already checked in today. Open attendance record updated; use Check-Out when ready.",
        );
      } else {
        toast.error(error.response?.data?.message || "Check-In failed.");
      }
    }
  };

  // ✅ Handle Check-Out (multi-attendance model)
  const handleCheckOut = async (employee, selectedTime) => {
    try {
      if (!selectedTime) {
        toast.error("Please select a valid time for Check-Out.");
        return;
      }
      const currentDate = new Date().toISOString().split("T")[0];
      const checkOutDate = dayjs(selectedTime).toDate();

      const checkOutData = {
        employeeId: employee?.employee_ID,
        date: currentDate,
        checkOut: checkOutDate,
      };

      await Axios.post(
        "/multi-attendance/manual-checkout-by-employee",
        checkOutData,
      );
      toast.success(
        `Check-Out successful for ${employee?.name} at ${dayjs(selectedTime).format("hh:mm A")}`,
      );
      fetchTodayAttendance();
    } catch (error) {
      toast.error(error.response?.data?.message || "Check-Out failed.");
    }
  };

  // ✅ Handle Delete Employee
  const handleDelete = async (id) => {
    try {
      await Axios.delete(`/employee/delete-employee/${id}`);
      toast.success("Employee deleted successfully.");
      fetchEmployeeData();
    } catch (error) {
      toast.error("Failed to delete employee.");
    }
  };

  const handleExtract = async (record) => {
    navigate(`/extract/${record?.employee_ID}/${record?.name}`);
  };

  // ✅ Navigate to Edit
  const handleEdit = (rowData) => {
    navigate(`/addnewemployee/${rowData?.employee_ID}`);
  };

  const handleView = (rowData) => {
    navigate(`/viewemployee/${rowData?.employee_ID}`);
  };

  // ✅ Add New Employee
  // ✅ Add New Employee
const handleAddEmployee = () => {
  navigate("/addnewemployee");
};

const handleViewDetails = (employee) => {
  navigate(`/attendance-details/${employee?.employee_ID}`);
};

const fetchNonClosed = async () => {
  try {
    const res = await Axios.get("/multi-attendance/non-closed");
    setNonClosedData(res.data?.data || []);
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to fetch non‑closed attendance");
  }
};

const handleCloseAttendance = async (record) => {
  try {
    await Axios.post("/multi-attendance/manual-checkout-by-employee", {
      employeeId: record.employeeId,
      date: record.date,
    });
    toast.success("Attendance closed");
    fetchNonClosed();
  } catch (e) {
    toast.error(e.response?.data?.message || "Failed to close attendance");
  }
};


  const fetchWifi = async () => {
    try {
      const res = await Axios.get("/wifi/get");

      if (res?.data?.data?.length > 0) {
        const wifi = res.data.data[0];
        setWifiData(wifi);
        setWifiForm({
          username: wifi.username,
          password: wifi.password,
        });
      }
    } catch (error) {
      toast.error("Failed to fetch Wifi details");
    }
  };

  const handleWifiUpdate = async () => {
    try {
      if (!wifiData?._id) return;
      const res = await Axios.patch(`/wifi/edit/${wifiData._id}`, wifiForm);
      toast.success("WiFi updated successfully");
      setWifiData(res.data.data);
      setIsWifiEdit(false);
    } catch (error) {
      toast.error("Failed to update WiFi");
    }
  };

  const fetchFacio = async () => {
    try {
      const res = await Axios.get("/facio/status");
      console.log("Facio Status:", res?.data?.data);
      //setFacio(res?.data?.data);
    } catch (error) {
      console.error("Facio fetch error", error);
    }
  };

  useEffect(() => {
    // first call
    fetchFacio();

    // call every 10 seconds
    const interval = setInterval(() => {
      fetchFacio();
    }, 100000);

    // cleanup
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchWifi();
  }, []);
  // ✅ Table Columns
  const baseColumns = [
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
      sorter: (a, b) => a.employee_ID.localeCompare(b.employee_ID),
    },
    {
      title: "Today's Status",
      key: "todayStatus",
      render: (_, record) => {
        const todayRecs = todayAttendance.filter(
          (a) => a.employeeId === record.employee_ID
        );
        if (todayRecs.length === 0) {
          return <Tag color="default">Not Checked In</Tag>;
        }
        const hasOpen = todayRecs.some((a) => a.status === "OPEN");
        if (hasOpen) {
          return <Tag color="orange">Open Check-In</Tag>;
        }
        return <Tag color="green">Closed</Tag>;
      },
    },
    {
      title: "Check-In",
      key: "checkin",
      render: (_, record) => {
        const hasOpen = todayAttendance.some(
          (a) => a.employeeId === record.employee_ID && a.status === "OPEN"
        );
        return (
          <CheckInOut
            type="in"
            employee={record}
            onCheck={handleCheckIn}
            disabled={hasOpen}
            statusText={hasOpen ? "Checked In" : null}
          />
        );
      },
    },
    {
      title: "Check-Out",
      key: "checkout",
      render: (_, record) => {
        const hasOpen = todayAttendance.some(
          (a) => a.employeeId === record.employee_ID && a.status === "OPEN"
        );
        return (
          <CheckInOut
            type="out"
            employee={record}
            onCheck={handleCheckOut}
            disabled={!hasOpen}
          />
        );
      },
    },
  ];

  if (isConsultant) {
    baseColumns.push({
      title: "Details",
      key: "details",
      render: (_, record) => (
        <Button
          type="default"
          icon={<Icon icon="mdi:eye-outline" />}
          onClick={() => handleViewDetails(record)}
        />
      ),
    });
  }

  baseColumns.push({
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        {/* 👁 View Button */}
        <Button
          icon={<Icon icon="mdi:eye-outline" />}
          onClick={() => handleView(record)}
        />
        <Button
          type="primary"
          icon={<Icon icon="mdi:pencil-outline" />}
          onClick={() => handleEdit(record)}
        />
        <Popconfirm
          title="Delete Employee"
          description="Are you sure you want to delete this employee?"
          onConfirm={() => handleDelete(record.employee_ID)}
          okText="Yes"
          cancelText="No"
        >
          <Button danger icon={<Icon icon="mdi:delete-outline" />} />
        </Popconfirm>

        {/* Show only if vectorCode NOT exists */}
        {!record?.vectorCode && (
          <Button
            type="default"
            style={{
              borderColor: "#faad14",
              color: "#faad14",
            }}
            icon={<Icon icon="mdi:face-recognition" />}
            onClick={() => handleExtract(record)}
          />
        )}
      </Space>
    ),
  });

  const columns = baseColumns;

  // ✅ Filter employees
  const filteredData = employeeData.filter(
    (emp) =>
      emp.name.toLowerCase().includes(globalFilter.toLowerCase()) ||
      emp.employee_ID.toLowerCase().includes(globalFilter.toLowerCase()),
  );

  const isFacioOk =
    facio?.camera_status === "working" &&
    facio?.kit_status === "working" &&
    facio?.wifi_status === "online";

  useEffect(() => {
    if (facio && !isFacioOk) {
      toast.error("Facio Device Problem Detected!");
    }
  }, [facio]);

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <div className="flex items-center mb-6">
        <Icon icon="mdi:account-group" className="text-3xl text-[#19A0AD]" />
        <h2 className="text-2xl font-semibold text-gray-800 ml-2">
          Employee Attendance
        </h2>
      </div>

      {/* Filters */}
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
        <Button
          onClick={() => {
            setIsWifiModalOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Icon icon="mdi:wifi" width="20" height="20" />
        </Button>
        <Button onClick={() => setSettingModelView(true)}>
          <Icon
            icon="mdi:cog-outline"
            width="22"
            color={isFacioOk ? "green" : "red"}
          />
        </Button>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="employee_ID"
        pagination={{ pageSize: 10 }}
        loading={isLoading}
        bordered
      />

      {isConsultant && (
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4 text-[#19A0AD]">
            <Icon icon="mdi:clock-alert-outline" className="text-2xl" />
            <h3 className="text-xl font-bold">Non-Closed Attendance Records</h3>
          </div>
          <Table
            columns={[
              {
                title: "Name",
                dataIndex: "name",
                key: "name",
              },
              {
                title: "Employee ID",
                dataIndex: "employeeId",
                key: "employeeId",
              },
              {
                title: "Date",
                dataIndex: "date",
                key: "date",
              },
              {
                title: "Check-In Time",
                dataIndex: "checkIn",
                key: "checkIn",
                render: (text) => dayjs(text).format("hh:mm A"),
              },
              {
                title: "Actions",
                key: "actions",
                render: (_, record) => (
                  <Popconfirm
                    title="Close Attendance"
                    description="Are you sure you want to close this attendance record?"
                    onConfirm={() => handleCloseAttendance(record)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button type="primary" danger>
                      Close Attendance
                    </Button>
                  </Popconfirm>
                ),
              },
            ]}
            dataSource={nonClosedData}
            rowKey="_id"
            pagination={{ pageSize: 5 }}
            bordered
          />
        </div>
      )}
      {/*---------------------- WiFi Configuration---------------- */}
      <Modal
        title={
          <div className="flex items-center gap-2">
            <Icon icon="mdi:wifi" width="22" height="22" />
            <span className="text-lg font-semibold">WiFi Configuration</span>
          </div>
        }
        open={isWifiModalOpen}
        onCancel={() => {
          setIsWifiModalOpen(false);
          setIsWifiEdit(false);
        }}
        footer={null}
        centered
      >
        {wifiData ? (
          <div className="space-y-4">
            {isWifiEdit ? (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    WiFi Username
                  </label>
                  <Input
                    size="large"
                    placeholder="Enter WiFi Username"
                    value={wifiForm.username}
                    onChange={(e) =>
                      setWifiForm({ ...wifiForm, username: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">
                    WiFi Password
                  </label>
                  <Input.Password
                    size="large"
                    placeholder="Enter WiFi Password"
                    value={wifiForm.password}
                    onChange={(e) =>
                      setWifiForm({ ...wifiForm, password: e.target.value })
                    }
                  />
                </div>

                <div className="flex justify-end gap-2 mt-4">
                  <Button onClick={() => setIsWifiEdit(false)}>Cancel</Button>
                  <Button
                    type="primary"
                    icon={<Icon icon="mdi:content-save-outline" />}
                    onClick={handleWifiUpdate}
                  >
                    Save Changes
                  </Button>
                </div>
              </>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg border">
                <div className="mb-3">
                  <p className="text-sm text-gray-500">WiFi Username</p>
                  <p className="text-base font-medium">{wifiData.username}</p>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-500">WiFi Password</p>
                  <p className="text-base font-medium">••••••••••</p>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="primary"
                    icon={<Icon icon="mdi:pencil-outline" />}
                    onClick={() => setIsWifiEdit(true)}
                  >
                    Edit WiFi
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500">
            <Icon icon="mdi:wifi-off" width="40" height="40" />
            <p className="mt-2">No WiFi details available</p>
          </div>
        )}
      </Modal>

      {/*-------------- Quantum Facio Configuration -------------- */}

      <Modal
        title={
          <div className="flex items-center gap-2">
            <Icon icon="mdi:cog-outline" width="22" height="22" />
            <span className="text-lg font-semibold">
              Quantum Facio Configuration
            </span>
          </div>
        }
        open={settingModelView}
        onCancel={() => {
          setSettingModelView(false);
        }}
        footer={null}
        centered
      >
        {facio ? (
          <div className="bg-gray-50 p-4 rounded-lg border space-y-4">
            {/* Camera Status */}
            <div className="flex justify-between items-center">
              <p className="text-gray-600 font-medium">Camera Status</p>
              <span className="flex items-center gap-2">
                <Icon
                  icon="mdi:cctv"
                  width="20"
                  color={facio.camera_status === "working" ? "green" : "red"}
                />
                {facio.camera_status}
              </span>
            </div>

            {/* WiFi Status */}
            <div className="flex justify-between items-center">
              <p className="text-gray-600 font-medium">WiFi Status</p>
              <span className="flex items-center gap-2">
                <Icon
                  icon="mdi:wifi"
                  width="20"
                  color={facio.wifi_status === "online" ? "green" : "red"}
                />
                {facio.wifi_status}
              </span>
            </div>

            {/* Kit Status */}
            <div className="flex justify-between items-center">
              <p className="text-gray-600 font-medium">Facio Status</p>
              <span className="flex items-center gap-2">
                <Icon
                  icon="mdi:chip"
                  width="20"
                  color={facio.kit_status === "working" ? "green" : "red"}
                />
                {facio.kit_status}
              </span>
            </div>

            {/* Date & Time */}
            <div className="border-t pt-3 text-sm text-gray-500">
              Last Update : {facio.date} {facio.time}
            </div>
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500">
            <Icon icon="mdi:database-off" width="40" />
            <p className="mt-2">No Facio data available</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ✅ Reusable Check-In / Check-Out component
const CheckInOut = ({ type, employee, onCheck, disabled, statusText }) => {
  const [selectedTime, setSelectedTime] = useState(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const handleOk = (time) => {
    setSelectedTime(time);
    onCheck(employee, time);
    setIsPickerOpen(false);
  };

  return (
    <div className="flex gap-2 items-center">
      <DatePicker
        picker="time"
        showTime={{ format: "hh:mm A" }}
        value={selectedTime ? dayjs(selectedTime) : null}
        onOk={(time) => handleOk(time)}
        onChange={(time) => setSelectedTime(time)}
        format="hh:mm A"
        disabled={disabled}
      />
      <Button
        type="default"
        style={{
          borderColor: disabled ? "#d9d9d9" : (type === "in" ? "#52c41a" : "#ff4d4f"),
          color: disabled ? "rgba(0,0,0,0.25)" : (type === "in" ? "#52c41a" : "#ff4d4f"),
        }}
        icon={
          <Icon
            icon={type === "in" ? "mdi:login-variant" : "mdi:logout-variant"}
          />
        }
        onClick={() => {
          if (!selectedTime) toast.error("Please select time first.");
          else onCheck(employee, selectedTime);
        }}
        disabled={disabled}
      >
        {statusText ? statusText : (type === "in" ? "Check-In" : "Check-Out")}
      </Button>
    </div>
  );
};

export default Attendance;
