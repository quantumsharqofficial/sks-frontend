import React, { useState, useEffect } from "react";
import { Modal, Table, Spin } from "antd";
import Axios from "../utils/Axios";
import { Icon } from "@iconify/react";

const AttendanceDetailsModal = ({ open, onClose, employee }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    if (open && employee?.employee_ID) {
      fetchMonthlyDetails();
    }
  }, [open, employee]);

  const fetchMonthlyDetails = async () => {
    try {
      setLoading(true);
      const res = await Axios.get(`/multi-attendance/monthly/${employee.employee_ID}`);
      setData(res.data?.data || []);
    } catch (err) {
      console.error("Failed to fetch monthly details", err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "Month",
      dataIndex: "month",
      key: "month",
      render: (text) => {
        const [year, month] = text.split("-");
        const date = new Date(year, month - 1);
        return date.toLocaleString("default", { month: "long", year: "numeric" });
      },
    },
    {
      title: "Days Present",
      dataIndex: "presentDays",
      key: "presentDays",
      align: "center",
      render: (val) => (
        <span className="px-3 py-1 bg-[#e6f7ff] text-[#1890ff] rounded-full text-xs font-semibold">
          {val} {val === 1 ? "day" : "days"}
        </span>
      ),
    },
    {
      title: "Total Hours",
      dataIndex: "totalHours",
      key: "totalHours",
      align: "center",
      render: (val) => `${val} hrs`,
    },
  ];

  return (
    <Modal
      title={
        <div className="flex items-center gap-2 text-[#19A0AD] border-b pb-3">
          <Icon icon="mdi:calendar-clock" className="text-2xl" />
          <span className="text-lg font-bold">
            Attendance Details: {employee?.name || "Employee"}
          </span>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={650}
      centered
      className="attendance-details-modal"
    >
      <div className="py-4">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Spin size="large" />
          </div>
        ) : (
          <Table
            dataSource={data}
            columns={columns}
            rowKey="month"
            pagination={{ pageSize: 5 }}
            bordered
            size="middle"
          />
        )}
      </div>
    </Modal>
  );
};

export default AttendanceDetailsModal;
