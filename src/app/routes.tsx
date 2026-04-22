import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PatientDashboard from "./pages/PatientDashboard";
import SymptomChecker from "./pages/SymptomChecker";
import AppointmentBooking from "./pages/AppointmentBooking";
import MedicalHistory from "./pages/MedicalHistory";

// 1. Import your existing doctor pages
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorPrescriptions from "./pages/DoctorPrescriptions";
import DoctorPatients from "./pages/Doctorpatients"; // Note the casing based on your screenshot

export const router = createBrowserRouter([
  { path: "/", Component: Landing },
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
  { path: "/patient/dashboard", Component: PatientDashboard },
  { path: "/patient/symptom-checker", Component: SymptomChecker },
  { path: "/patient/appointments", Component: AppointmentBooking },
  { path: "/patient/medical-history", Component: MedicalHistory },
  
  // 2. Add the doctor routes correctly
  { path: "/doctor/dashboard", Component: DoctorDashboard },
  { path: "/doctor/appointments", Component: DoctorAppointments },
  { path: "/doctor/prescriptions", Component: DoctorPrescriptions },
  { path: "/doctor/patients", Component: DoctorPatients },
]);