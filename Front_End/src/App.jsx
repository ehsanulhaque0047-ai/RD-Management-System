import NavScrollBar from "./NavScrollBar";

import Home from "./Home";
import About from "./About";
import Math from "./Math";

import Dashboard from "./Dashboard";
import Rdapi from "./Rdapi";
import Login from "./Login";

import UserDashboard from "./UserDashboard";

import AdminDashboard from "./AdminDashboard";
import AdminCustomers from "./AdminCustomers";
import AdminPassbooks from "./AdminPassbooks";
import AdminLoanEligibility from "./AdminLoanEligibility";

import ProtectedRoute from "./auth/ProtectedRoute";

import { Routes, Route } from "react-router-dom";

import MyRdDetails from "./MyRdDetails";
import MyPassbook from "./MyPassbook";

export default function App() {
  return (
    <>
      {/* ========================================= */}
      {/* NAVIGATION BAR */}
      {/* ========================================= */}

      <NavScrollBar />

      <Routes>
        {/* ========================================= */}
        {/* PUBLIC ROUTES */}
        {/* ========================================= */}

        <Route path="/home" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/Math" element={<Math />} />

        <Route path="/Dashboard" element={<Dashboard />} />

        <Route path="/Rdapi" element={<Rdapi />} />

        <Route path="/login" element={<Login />} />

        {/* ========================================= */}
        {/* USER DASHBOARD */}
        {/* ========================================= */}

        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* USER - RD DETAILS */}
        {/* ========================================= */}

        <Route
          path="/user/rd-details"
          element={
            <ProtectedRoute>
              <MyRdDetails />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* USER - PASSBOOK */}
        {/* ========================================= */}

        <Route
          path="/user/passbook"
          element={
            <ProtectedRoute>
              <MyPassbook />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* ADMIN DASHBOARD */}
        {/* ADMIN ONLY */}
        {/* ========================================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* ADMIN - CUSTOMER MANAGEMENT */}
        {/* ADMIN ONLY */}
        {/* ========================================= */}

        <Route
          path="/admin/customers"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminCustomers />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* ADMIN - PASSBOOK MANAGEMENT */}
        {/* ADMIN ONLY */}
        {/* ========================================= */}

        <Route
          path="/admin/passbooks"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminPassbooks />
            </ProtectedRoute>
          }
        />

        {/* ========================================= */}
        {/* ADMIN - LOAN ELIGIBILITY */}
        {/* ADMIN ONLY */}
        {/* ========================================= */}

        <Route
          path="/admin/loan-eligibility"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminLoanEligibility />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
