import React, { useState, useEffect } from "react";
import { Table, DatePicker, Breadcrumb, Card } from "antd";
import { Icon } from "@iconify/react";
import dayjs from "dayjs";
import axiosInstance from "../../utils/Axios";

const AttendanceData = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs()); // default to today

  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        const dateString = selectedDate.format("YYYY-MM-DD");
        const response = await axiosInstance.get(
          `/multi-attendance/find-date/${dateString}`,
        );
        if (response?.data?.success) {
          const formattedData = response.data.data.map((item) => {
            const formatTime = (time) => {
              if (!time) return "-";

              return new Date(time).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              });
            };

            return {
              ...item,
              employee_ID: item.employeeId,
              checkInTime: formatTime(item.checkIn),
              checkOutTime: formatTime(item.checkOut),
              status: item.status,
            };
          });

          setAttendanceData(formattedData);
          console.log(response?.data);
        } else {
          setAttendanceData([]);
        }
      } catch (error) {
        console.error("Error fetching attendance data:", error);
        setAttendanceData([]);
      }
    };

    fetchAttendanceData();
  }, [selectedDate]);

  const columns = [
    {
      title: (
        <span className="flex items-center gap-2 text-black font-semibold">
          <Icon icon="mdi:card-account-details-outline" width="20" />
          Employee ID
        </span>
      ),
      dataIndex: "employee_ID",
      key: "employee_ID",
    },
    {
      title: (
        <span className="flex items-center gap-2 text-black font-semibold">
          <Icon icon="mdi:account" width="20" />
          Employee Name
        </span>
      ),
      dataIndex: "name",
      key: "name",
    },
    {
      title: (
        <span className="flex items-center gap-2 text-black font-semibold">
          <Icon icon="mdi:clock-in" width="20" />
          Check-In Time
        </span>
      ),
      dataIndex: "checkInTime",
      key: "checkInTime",
    },
    {
      title: (
        <span className="flex items-center gap-2 text-black font-semibold">
          <Icon icon="mdi:clock-out" width="20" />
          Check-Out Time
        </span>
      ),
      dataIndex: "checkOutTime",
      key: "checkOutTime",
    },
    {
      title: (
        <span className="flex items-center gap-2 text-black font-semibold">
          <Icon icon="mdi:checkbox-marked-circle-outline" width="20" />
          Status
        </span>
      ),
      dataIndex: "status",
      key: "status",
      render: (status) => (status ? status : "-"),
    },
  ];

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          {
            title: (
              <span className="text-[#19A0AD] font-semibold">
                <Icon icon="mdi:calendar-check-outline" className="mr-1" />
                Attendance
              </span>
            ),
          },
          {
            title: (
              <span className="text-gray-500">
                <Icon icon="mdi:chevron-right" className="mx-1" />
                Attendance Details
              </span>
            ),
          },
        ]}
      />

      {/* Card Section */}
      <Card
        title={
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold m-0 flex items-center gap-2">
              <Icon icon="mdi:clipboard-text-outline" width="24" />
              Attendance Details
            </h2>
            <DatePicker
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              format="YYYY-MM-DD"
              className="w-40"
            />
          </div>
        }
        className="shadow-md mt-4 rounded-xl"
      >
        <Table
          columns={columns}
          dataSource={attendanceData}
          rowKey={(record) => record._id || record.employee_ID}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: "No attendance records found for this date." }}
        />
      </Card>
    </div>
  );
};

export default AttendanceData;
