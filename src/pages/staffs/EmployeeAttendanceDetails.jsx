import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Table, Button, Card, Breadcrumb, Tag, Popconfirm, Spin, Collapse, DatePicker } from "antd";
import { Icon } from "@iconify/react";
import dayjs from "dayjs";
import Axios from "../../utils/Axios";
import { toast } from "react-hot-toast";

const CloseAction = ({ record, onConfirm }) => {
  const [selectedTime, setSelectedTime] = useState(null);

  const handleClose = () => {
    if (!selectedTime) {
      toast.error("Please select a check-out time first");
      return;
    }
    const [year, month, day] = record.date.split("-");
    const checkOutDate = dayjs(selectedTime)
      .year(parseInt(year))
      .month(parseInt(month) - 1)
      .date(parseInt(day))
      .toDate();

    onConfirm(record, checkOutDate);
  };

  return (
    <div className="flex gap-2 items-center">
      <DatePicker
        picker="time"
        showTime={{ format: "hh:mm A" }}
        value={selectedTime}
        onChange={setSelectedTime}
        format="hh:mm A"
        placeholder="Select Time"
        style={{ width: 130 }}
      />
      <Popconfirm
        title="Close Attendance"
        description="Close this record with the selected time?"
        onConfirm={handleClose}
        okText="Yes"
        cancelText="No"
        disabled={!selectedTime}
      >
        <Button
          type="primary"
          size="small"
          danger
          disabled={!selectedTime}
          className="flex items-center gap-1"
        >
          <Icon icon="mdi:clock-check-outline" /> Close
        </Button>
      </Popconfirm>
    </div>
  );
};

const EmployeeAttendanceDetails = () => {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [monthlyGroups, setMonthlyGroups] = useState([]);
  const [employeeName, setEmployeeName] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(dayjs()); // default to current month

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const res = await Axios.get(`/multi-attendance/monthly/${employeeId}`);
      const groups = res.data?.data || [];
      setMonthlyGroups(groups);
      if (groups.length > 0 && groups[0].records?.length > 0) {
        setEmployeeName(groups[0].records[0].name || employeeId);
      } else {
        try {
          const empRes = await Axios.get("/employee/get-all");
          const emp = empRes.data?.data?.find(e => e.employee_ID === employeeId);
          if (emp) setEmployeeName(emp.name);
        } catch (_) {}
      }
    } catch (err) {
      toast.error("Failed to fetch attendance details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (employeeId) {
      fetchAttendance();
    }
  }, [employeeId]);

  const handleCloseAttendance = async (record, checkOutDate) => {
    try {
      await Axios.post("/multi-attendance/manual-checkout-by-employee", {
        employeeId: record.employeeId,
        date: record.date,
        checkOut: checkOutDate,
      });
      toast.success("Attendance record closed successfully");
      fetchAttendance();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to close attendance");
    }
  };

  const getMonthName = (monthStr) => {
    const [year, month] = monthStr.split("-");
    return new Date(year, month - 1).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });
  };

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (text) => dayjs(text).format("DD-MM-YYYY"),
    },
    {
      title: "Check-In Time",
      dataIndex: "checkIn",
      key: "checkIn",
      render: (text) => (text ? dayjs(text).format("hh:mm A") : "-"),
    },
    {
      title: "Check-Out Time",
      dataIndex: "checkOut",
      key: "checkOut",
      render: (text) => (text ? dayjs(text).format("hh:mm A") : "-"),
    },
    {
      title: "Duration",
      key: "duration",
      render: (_, record) => {
        if (record.checkIn && record.checkOut) {
          const diff = dayjs(record.checkOut).diff(dayjs(record.checkIn), "minute");
          const hrs = Math.floor(diff / 60);
          const mins = diff % 60;
          return `${hrs}h ${mins}m`;
        }
        return "-";
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "CLOSED" ? "green" : "orange"}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        record.status === "OPEN" ? (
          <CloseAction record={record} onConfirm={handleCloseAttendance} />
        ) : null
      ),
    },
  ];

  // Filter groups to display only the selected month
  const filteredGroups = monthlyGroups.filter(
    (group) => group.month === selectedMonth.format("YYYY-MM")
  );

  return (
    <div className="p-6">
      <Breadcrumb
        items={[
          {
            title: (
              <span className="text-[#19A0AD] font-semibold cursor-pointer" onClick={() => navigate("/attendance")}>
                <Icon icon="mdi:account-group" className="inline mr-1" />
                Attendance
              </span>
            ),
          },
          {
            title: <span className="text-gray-500">Employee Details</span>,
          },
        ]}
        className="mb-4"
      />

      <Card
        title={
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Button type="text" onClick={() => navigate("/attendance")} icon={<Icon icon="mdi:arrow-left" className="text-xl" />} />
              <div>
                <h2 className="text-2xl font-bold m-0 text-gray-800">
                  {employeeName || "Employee"} Details
                </h2>
                <p className="text-sm text-gray-500 m-0">ID: {employeeId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DatePicker
                picker="month"
                value={selectedMonth}
                onChange={(date) => setSelectedMonth(date || dayjs())}
                format="MMMM YYYY"
                className="w-44"
                allowClear={false}
              />
              <Button type="primary" onClick={fetchAttendance} icon={<Icon icon="mdi:refresh" />}>
                Refresh
              </Button>
            </div>
          </div>
        }
        className="shadow-md rounded-xl"
      >
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Spin size="large" />
          </div>
        ) : filteredGroups.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Icon icon="mdi:clipboard-off-outline" className="text-5xl mx-auto mb-2 text-gray-300" />
            <p>No attendance records found for {selectedMonth.format("MMMM YYYY")}.</p>
          </div>
        ) : (
          <Collapse defaultActiveKey={[filteredGroups[0]?.month]} className="bg-transparent border-none">
            {filteredGroups.map((group) => (
              <Collapse.Panel
                header={
                  <div className="flex justify-between items-center w-full pr-4">
                    <span className="font-semibold text-lg text-[#19A0AD]">
                      {getMonthName(group.month)}
                    </span>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>
                        Present: <strong>{group.presentDays}</strong> days
                      </span>
                      <span>
                        Total Hours: <strong>{group.totalHours}</strong> hrs
                      </span>
                    </div>
                  </div>
                }
                key={group.month}
                className="mb-4 bg-white border border-gray-100 rounded-lg shadow-sm overflow-hidden"
              >
                <Table
                  columns={columns}
                  dataSource={group.records}
                  rowKey="_id"
                  pagination={false}
                  bordered
                  size="middle"
                />
              </Collapse.Panel>
            ))}
          </Collapse>
        )}
      </Card>
    </div>
  );
};

export default EmployeeAttendanceDetails;
