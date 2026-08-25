import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

import { Link } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

import "./NavScrollBar.css";

export default function NavScrollBar() {
  const { role, isAuthenticated, logout } = useAuth();

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand>RD System</Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <nav id="first">
            {/* MAIN MENU - BEFORE LOGIN */}
            {!isAuthenticated && (
              <>
                <Link to="/home">Home</Link>

                <Link to="/about">About</Link>

                <Link to="/Math">Math</Link>

                <Link to="/Dashboard">Dashboard</Link>

                <Link to="/Rdapi">Recurring Deposit Form</Link>

                <Link to="/login">Login</Link>
              </>
            )}

            {/* USER MENU - AFTER USER LOGIN */}
            {isAuthenticated && role === "USER" && (
              <>
                <Link to="/user">My Dashboard</Link>

                <Button
                  className="logout-btn"
                  variant="outline-danger"
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            )}

            {/* ADMIN MENU - AFTER ADMIN LOGIN */}
            {isAuthenticated && role === "ADMIN" && (
              <>
                <Link to="/admin">Admin Dashboard</Link>

                <Button
                  className="logout-btn"
                  variant="outline-danger"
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
