import React from "react";
import { Routes, Route } from "react-router-dom";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import PatientRegistration from "./pages/PatientRegistration";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorSchedule from "./pages/DoctorSchedule";
import Feedback from "./pages/Feedback";
import About from "./pages/About";
import Login from "./pages/Login";

const App = () => {
  return (
    <>
      <ResponsiveAppBar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/patient-registration" element={
          <ProtectedRoute>
            <PatientRegistration />
          </ProtectedRoute>
        } />
        <Route path="/doctor-appointments" element={
          <ProtectedRoute>
            <DoctorAppointments />
          </ProtectedRoute>
        } />
        <Route path="/doctor-schedule" element={
          <ProtectedRoute>
            <DoctorSchedule />
          </ProtectedRoute>
        } />
        <Route path="/feedback" element={
          <ProtectedRoute>
            <Feedback />
          </ProtectedRoute>
        } />
        <Route path="/About" element={
          <ProtectedRoute>
            <About/>
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
};

export default App;
