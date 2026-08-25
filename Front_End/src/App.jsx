// =========================================
// IMPORT PAGES
// =========================================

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

import MyRdDetails from "./MyRdDetails";
import MyPassbook from "./MyPassbook";

// =========================================
// PROTECTED ROUTE
// =========================================

import ProtectedRoute from "./auth/ProtectedRoute";

// =========================================
// REACT ROUTER
// =========================================

import { Routes, Route, Navigate } from "react-router-dom";

// =========================================
// APP COMPONENT
// =========================================

export default function App() {
  return (
    <>
      {/* ========================================= */}
      {/* NAVIGATION BAR */}
      {/* ========================================= */}

      <NavScrollBar />

      {/* ========================================= */}
      {/* ALL APPLICATION ROUTES */}
      {/* ========================================= */}

      <Routes>
        {/* ========================================= */}
        {/* ROOT ROUTE */}
        {/* ========================================= */}

        {/*
          When the website is opened at "/",
          redirect the user to the Home page.
        */}

        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* ========================================= */}
        {/* PUBLIC ROUTES */}
        {/* ========================================= */}

        {/* Home */}
        <Route path="/home" element={<Home />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Math */}
        <Route path="/Math" element={<Math />} />

        {/* Dashboard */}
        <Route path="/Dashboard" element={<Dashboard />} />

        {/* RD Registration */}
        <Route path="/Rdapi" element={<Rdapi />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* ========================================= */}
        {/* USER DASHBOARD */}
        {/* ========================================= */}

        {/*
          ProtectedRoute checks whether the user
          is authenticated before displaying
          the User Dashboard.
        */}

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

        {/* ========================================= */}
        {/* UNKNOWN ROUTE */}
        {/* ========================================= */}

        {/*
          Any URL that does not match an existing
          route will redirect to the Home page.
        */}

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  );
}
