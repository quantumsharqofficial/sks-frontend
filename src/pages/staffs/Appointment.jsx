import React, { useEffect, useState } from "react";
import Axios from "../../utils/Axios";
import { Table, Modal, Tabs, Input, Button, Tag } from "antd";
import { Icon } from "@iconify/react";
import { toast } from "react-hot-toast";
import { formatDateDDMMYYYY, formatDateReverse } from "../../utils/format";

const { TabPane } = Tabs;

const Appointment = () => {
  const [bookingData, setBookingData] = useState([]);
  const [callAppointment, setCallAppointment] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [formData, setFormData] = useState({
    patientName: "",
    contactNumber: "",
    appointmentDate: "",
    time: "",
    appointmentType: "",
  });
  const [isModalVisible, setIsModalVisible] = useState(false);

  const getBookingDetails = async () => {
    try {
      const response = await Axios.get("/patient/getBookingDetails");
      setBookingData(
        response.data.response.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const getPhoneCallAppointment = async () => {
    try {
      const response = await Axios.get("/phone/get-phone-booking");
      setCallAppointment(response.data.response.reverse() || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBookingDetails();
    getPhoneCallAppointment();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleDateChange = (e) => setSelectedDate(e.target.value);

  const filteredCallBookings = selectedDate
    ? callAppointment.filter(
        (booking) =>
          new Date(booking.appointmentDate).toISOString().split("T")[0] ===
          selectedDate
      )
    : callAppointment;

  const filteredBookings = selectedDate
    ? bookingData.filter(
        (booking) =>
          new Date(booking.appointmentDate).toISOString().split("T")[0] ===
          selectedDate
      )
    : bookingData;

  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => setIsModalVisible(false);

  const handleSubmit = async () => {
    try {
      const response = await Axios.post(
        "/phone/create-phone-booking",
        formData
      );
      if (response.data.status === 201) {
        toast.success(response.data.message);
        setIsModalVisible(false);
        getPhoneCallAppointment();
      } else {
        toast.error(response.data.message);
        setIsModalVisible(false);
      }
    } catch (error) {
      toast.error("Please try again later!");
      console.log(error);
    }
  };

  const handleDelete = async (endPoint) => {
    try {
      const response = await Axios.delete(endPoint);
      if (response.data.status === 200) toast.success("Appointment deleted!");
      else toast.error(response.data.message);

      getPhoneCallAppointment();
      getBookingDetails();
    } catch (error) {
      toast.error("An error occurred!");
      console.log(error);
    }
  };

  const bookingColumns = [
    {
      title: "Patient Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Contact Number",
      dataIndex: "contactNo",
      key: "contactNo",
    },
    {
      title: "Appointment Date",
      dataIndex: "appointmentDate",
      key: "appointmentDate",
      render: (date) => formatDateDDMMYYYY(date),
    },
    {
      title: "Time",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Appointment Type",
      dataIndex: "type",
      key: "type",
      render: (type) => <Tag>{type === "Offline" ? "App" : type}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      render: (rowData) => (
        <Button
          type="primary"
          danger
          icon={<Icon icon="mdi:delete" />}
          onClick={() =>
            handleDelete("/patient/delete-appointment/" + rowData._id)
          }
        >
          Delete
        </Button>
      ),
    },
  ];

  const callColumns = [
    {
      title: "Patient Name",
      dataIndex: "patientName",
      key: "patientName",
    },
    {
      title: "Contact Number",
      dataIndex: "contactNumber",
      key: "contactNumber",
    },
    {
      title: "Appointment Date",
      dataIndex: "appointmentDate",
      key: "appointmentDate",
      render: (date) => formatDateReverse(date),
    },
    {
      title: "Time",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Appointment Type",
      dataIndex: "appointmentType",
      key: "appointmentType",
    },
    {
      title: "Action",
      key: "action",
      render: (rowData) => (
        <Button
          type="primary"
          danger
          icon={<Icon icon="mdi:delete" />}
          onClick={() =>
            handleDelete("/phone/delete-phone-booking/" + rowData._id)
          }
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Appointments</h1>

      <Tabs defaultActiveKey="1">
        <TabPane tab="Booked Appointments" key="1">
          <div className="my-4 flex flex-wrap gap-4">
            <Input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="w-40"
            />
            <Button onClick={() => setSelectedDate("")}>Clear Filter</Button>
            <Button onClick={showModal} type="primary">
              Create Appointment
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Table
              dataSource={filteredBookings}
              columns={bookingColumns}
              rowKey="_id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: "max-content" }}
            />
          </div>
        </TabPane>

        <TabPane tab="Call Appointments" key="2">
          <div className="my-4 flex flex-wrap gap-4">
            <Input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="w-40"
            />
            <Button onClick={() => setSelectedDate("")}>Clear Filter</Button>
            <Button onClick={showModal} type="primary">
              Create Appointment
            </Button>
          </div>

          <Table
            dataSource={filteredCallBookings}
            columns={callColumns}
            rowKey="_id"
            pagination={{ pageSize: 10 }}
          />
        </TabPane>
      </Tabs>

      <Modal
        title="Create Appointment"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            placeholder="Patient Name"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
          />
          <Input
            placeholder="Contact Number"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
          />
          <Input
            type="date"
            placeholder="Appointment Date"
            name="appointmentDate"
            value={formData.appointmentDate}
            onChange={handleChange}
          />
          <Input
            placeholder="Time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
          <Input
            placeholder="Appointment Type"
            name="appointmentType"
            value={formData.appointmentType}
            onChange={handleChange}
          />
          <div className="mt-4 text-right">
            <Button type="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Appointment;
