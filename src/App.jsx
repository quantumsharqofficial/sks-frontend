import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import LandingPage from "./pages/general/LandingPage";
import LoginPage from "./pages/general/LoginPage";
import ViewPatients from "./pages/general/ViewPatients";
import Navbar from "./layouts/Navbar";
import Sidebar from "./layouts/Sidebar";
import NextReviews from "./pages/staffs/NextReviews";
import BillsAndPayments from "./pages/staffs/BillsAndPayments";
import RehabBills from "./pages/staffs/RehabBills";
import TreatmentTracker from "./pages/staffs/TreatmentTracker";
import BillUpdateAndDownload from "./pages/staffs/BillUpdateAndDownload";
import Exercise from "./pages/staffs/Exercise";
import Appointment from "./pages/staffs/Appointment";
import TodayPatients from "./pages/staffs/TodayPatients";
import PhysioRecommendation from "./pages/staffs/PhysioRecommendation";
import AskOpinion from "./pages/staffs/AskOpinion";
import Salary from "./pages/staffs/Salary";
import Attendance from "./pages/staffs/Attendance";
import AttendanceData from "./pages/staffs/AttendanceData";
import PatientOverview from "./pages/staffs/PatientOverview";
import ConsultantDashboard from "./pages/staffs/ConsultantDashboard";
import Attachment from "./components/Attachment";
import PatientDetails from "./pages/general/PatientDetails";
import BasicAssessmentForm from "./components/forms/BasicAssessmentForm";
import AssessmentForms from "./components/forms/AssessmentForms";
import BasicAndParqForm from "./components/forms/BasicAndParqForm";
import ConsultantChat from "./pages/staffs/ConsultantChat";
import AllChats from "./pages/staffs/AllChats";
import PrivacyPolicy from "./pages/general/PrivacyPolicy";
import ExerciseLibrary from "./pages/staffs/ExerciseLibrary";
import AddEmployee from "./components/AddEmployee";
import Employee from "./pages/staffs/Employees";
import Extract from "./components/Extract";
import ViewEmployee from "./components/ViewEmployee";
import ProfilePage from "./pages/general/ProfilePage";

import EmployeeAttendanceDetails from "./pages/staffs/EmployeeAttendanceDetails";

// Patient Portal Imports
import PatientLayout from "./layouts/PatientLayout";
import PatientLogin from "./pages/patient/PatientLogin";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientPainTrackers from "./pages/patient/PatientPainTrackers";
import PatientBills from "./pages/patient/PatientBills";
import PatientVideos from "./pages/patient/PatientVideos";

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const hiddenRoutes = ["/", "/login", "/privacy-policy", "/patient/login"];
  const isPatientRoute = location.pathname.startsWith("/patient") && location.pathname !== "/patient/login";

  return (
    <div className="flex flex-col bg-gray-50">
      {/* ✅ Conditionally render Navbar */}
      {!hiddenRoutes.includes(location.pathname) && !isPatientRoute && (
        <Navbar toggleSidebar={toggleSidebar} />
      )}
      <div className="flex flex-row w-full">
        {/* ✅ Conditionally render Sidebar */}
        {!hiddenRoutes.includes(location.pathname) && !isPatientRoute && (
          <Sidebar isOpen={isSidebarOpen} />
        )}
        {/* Main content */}
        <main
          className={`flex-1 w-screen overflow-auto transition-all duration-300 ease-in-out 
            ${
              !hiddenRoutes.includes(location.pathname) && !isPatientRoute
                ? isSidebarOpen
                  ? "ml-20"
                  : "ml-20"
                : "ml-0"
            }`}
        >
          <Routes>
            {/* General */}
            <Route path="/" index element={<LandingPage />} />
            <Route path="/privacy-policy" index element={<PrivacyPolicy />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            <Route path="/view-patients" element={<ViewPatients />} />
            <Route
              path="/view-patients/basic-assessment/:id"
              element={<BasicAssessmentForm />}
            />

            <Route
              path="/view-patients/all-assessments/:id"
              element={<AssessmentForms />}
            />

            <Route path="/consultant-chat" element={<ConsultantChat />} />

            <Route path="/all-chats" element={<AllChats />} />

            <Route path="/exercise-library" element={<ExerciseLibrary />} />

            <Route
              path="/view-patients/basic-parq/:id"
              element={<BasicAndParqForm />}
            />

            <Route path="/view-patients/:id" element={<PatientDetails />} />

            <Route
              path="/consultant-dashboard"
              element={<ConsultantDashboard />}
            />

            <Route path="/today-patients" element={<TodayPatients />} />
            <Route path="/next-reviews" element={<NextReviews />} />

            <Route path="/bills-and-payments" element={<BillsAndPayments />} />

            <Route
              path="/bills-and-payments/:id"
              element={<BillUpdateAndDownload />}
            />

            <Route path="/rehab-bills" element={<RehabBills />} />

            <Route
              path="/treatment-tracker/:id"
              element={<TreatmentTracker />}
            />
            <Route path="/exercise/:id" element={<Exercise />} />

            <Route path="/booked-appointment" element={<Appointment />} />

            <Route path="/patient-overview/:id" element={<PatientOverview />} />

            <Route
              path="/physio-recommendation"
              element={<PhysioRecommendation />}
            />

            <Route path="/ask-opinion" element={<AskOpinion />} />
            <Route path="/salary" element={<Salary />} />
            <Route path="/employees" element={<Employee />} />
            <Route path="/addnewemployee" element={<AddEmployee />} />
            <Route path="viewemployee/:id" element={<ViewEmployee />} />
            <Route path="/addnewemployee/:id" element={<AddEmployee />} />
            <Route path="/extract/:id/:name" element={<Extract />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/attendance-data" element={<AttendanceData />} />
            <Route path="/attendance-details/:employeeId" element={<EmployeeAttendanceDetails />} />
            <Route path="/attachment/:id" element={<Attachment />} />

            {/* Patient Portal Routes */}
            <Route path="/patient/login" element={<PatientLogin />} />
            <Route path="/patient" element={<PatientLayout />}>
              <Route path="dashboard" element={<PatientDashboard />} />
              <Route path="appointments" element={<PatientAppointments />} />
              <Route path="pain-trackers" element={<PatientPainTrackers />} />
              <Route path="bills" element={<PatientBills />} />
              <Route path="videos" element={<PatientVideos />} />
            </Route>
          </Routes>
        </main>
      </div>
    </div>
  );
};
const App = () => (
  <Router>
    <AppLayout />
  </Router>
);

export default App;
