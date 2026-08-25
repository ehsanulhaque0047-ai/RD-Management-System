// =========================================
// IMPORT BOOTSTRAP COMPONENTS
// =========================================

import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

// =========================================
// REACT ROUTER
// =========================================

import { Link } from "react-router-dom";

// =========================================
// AUTH CONTEXT
// =========================================

import { useAuth } from "./auth/AuthContext";

// =========================================
// NAVBAR CSS
// =========================================

import "./NavScrollBar.css";

// =========================================
// NAVIGATION BAR COMPONENT
// =========================================

export default function NavScrollBar() {
  // Get authentication information
  // from AuthContext.
  const { role, isAuthenticated, logout } = useAuth();

  return (
    <Navbar expand="lg" className="bg-primary" variant="dark">
      <Container fluid>
        {/* ========================================= */}
        {/* WEBSITE BRAND */}
        {/* ========================================= */}

        <Navbar.Brand as={Link} to="/home">
          RD System
        </Navbar.Brand>

        {/* ========================================= */}
        {/* MOBILE MENU BUTTON */}
        {/* ========================================= */}

        <Navbar.Toggle aria-controls="main-navbar" />

        {/* ========================================= */}
        {/* NAVIGATION MENU */}
        {/* ========================================= */}

        <Navbar.Collapse id="main-navbar">
          <nav id="first" className="d-flex align-items-center gap-3">
            {/* ========================================= */}
            {/* PUBLIC MENU */}
            {/* ========================================= */}

            {!isAuthenticated && (
              <>
                {/* Home */}

                <Link to="/home">Home</Link>

                {/* About */}

                <Link to="/about">About</Link>

                {/* Math */}

                <Link to="/Math">Math</Link>

                {/* Dashboard */}

                <Link to="/Dashboard">Dashboard</Link>

                {/* RD Registration */}

                <Link to="/Rdapi">Recurring Deposit Form</Link>

                {/* Login */}

                <Link to="/login">Login</Link>
              </>
            )}

            {/* ========================================= */}
            {/* USER MENU */}
            {/* ========================================= */}

            {isAuthenticated && role === "USER" && (
              <>
                {/* User Dashboard */}

                <Link to="/user">My Dashboard</Link>

                {/* RD Details */}

                <Link to="/user/rd-details">My RD Details</Link>

                {/* Passbook */}

                <Link to="/user/passbook">My Passbook</Link>

                {/* Logout */}

                <Button
                  className="logout-btn"
                  variant="outline-light"
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            )}

            {/* ========================================= */}
            {/* ADMIN MENU */}
            {/* ========================================= */}

            {isAuthenticated && role === "ADMIN" && (
              <>
                {/* Admin Dashboard */}

                <Link to="/admin">Admin Dashboard</Link>

                {/* Customer Management */}

                <Link to="/admin/customers">Customers</Link>

                {/* Passbook Management */}

                <Link to="/admin/passbooks">Passbooks</Link>

                {/* Loan Eligibility */}

                <Link to="/admin/loan-eligibility">Loan Eligibility</Link>

                {/* Logout */}

                <Button
                  className="logout-btn"
                  variant="outline-light"
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            )}
          </nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
