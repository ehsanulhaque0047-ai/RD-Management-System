import { useState } from "react";

// =========================================
// CENTRAL AXIOS CONFIGURATION
// =========================================
// We no longer use:
// import axios from "axios";
//
// Instead, api comes from axiosConfig.js.
// The backend URL is taken from the .env file.
import api from "./api/axiosConfig";

import "./Rdapi.css";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

export default function Rdapi() {
  // =========================
  // Customer Details
  // =========================

  const [name, setName] = useState("");
  const [mob, setMob] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [rdAmount, setRdAmount] = useState("");
  const [accno, setAccno] = useState("");
  const [addr, setAddr] = useState("");

  // =========================
  // KYC Details
  // =========================

  const [adharno, setAdharno] = useState("");
  const [panno, setPanno] = useState("");

  // =========================
  // Nominee Details
  // =========================

  const [nomineeName, setNomineeName] = useState("");
  const [nomineeAdharno, setNomineeAdharno] = useState("");
  const [npanno, setNpanno] = useState("");
  const [naddr, setNaddr] = useState("");

  // =========================
  // Login Details
  // =========================

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // =========================
  // Agreement
  // =========================

  const [agree, setAgree] = useState(false);

  // =========================
  // Messages
  // =========================

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =========================
  // Submit
  // =========================

  const submitForm = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // =========================
    // Mobile validation
    // =========================

    if (!/^\d{10}$/.test(mob)) {
      setError("Mobile number must be exactly 10 digits.");

      return;
    }

    // =========================
    // Password validation
    // =========================

    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");

      return;
    }

    // =========================
    // Agreement validation
    // =========================

    if (!agree) {
      setError("Please accept the Terms & Conditions.");

      return;
    }

    // =========================
    // CUSTOMER DATA
    // =========================

    const customerData = {
      name: name,
      mob: mob,
      dob: dob,
      gender: gender,
      occupation: occupation,
      rdAmount: rdAmount,
      accno: accno,
      addr: addr,

      adharno: adharno,
      panno: panno,

      nomineeName: nomineeName,
      nomineeAdharno: nomineeAdharno,
      npanno: npanno,
      naddr: naddr,

      username: username,
      password: password,
      confirmPassword: confirmPassword,

      agree: agree,
    };

    console.log("Sending data:", customerData);

    try {
      // =========================================
      // SEND DATA TO SPRING BOOT BACKEND
      // =========================================
      //
      // Before:
      //
      // axios.post("http://localhost:8080/save")
      //
      // Now:
      //
      // api.post("/save")
      //
      // axiosConfig.js automatically adds
      // the Render backend base URL from .env.
      // =========================================

      const response = await api.post("/save", customerData);

      console.log("Server response:", response.data);

      // =========================
      // SUCCESS MESSAGE
      // =========================

      setMessage(
        "RD account created successfully. Customer USER account has been created.",
      );

      // =========================
      // CLEAR FORM
      // =========================

      setName("");
      setMob("");
      setDob("");
      setGender("");
      setOccupation("");
      setRdAmount("");
      setAccno("");
      setAddr("");

      setAdharno("");
      setPanno("");

      setNomineeName("");
      setNomineeAdharno("");
      setNpanno("");
      setNaddr("");

      setUsername("");
      setPassword("");
      setConfirmPassword("");

      setAgree(false);
    } catch (err) {
      console.log("Axios Error:", err);

      // =========================
      // BACKEND ERROR
      // =========================

      if (err.response) {
        console.log("Backend error:", err.response.data);

        setError(
          typeof err.response.data === "string"
            ? err.response.data
            : "Failed to create RD account.",
        );
      } else {
        // No response means frontend
        // could not connect to backend

        setError("Unable to connect to the Spring Boot server.");
      }
    }
  };

  // =========================================
  // UI
  // =========================================

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Recurring Deposit Registration</h2>

      {/* ========================= */}
      {/* SUCCESS MESSAGE */}
      {/* ========================= */}

      {message && <div className="alert alert-success">{message}</div>}

      {/* ========================= */}
      {/* ERROR MESSAGE */}
      {/* ========================= */}

      {error && <div className="alert alert-danger">{error}</div>}

      <Form onSubmit={submitForm}>
        <div className="row">
          {/* =========================
              CUSTOMER DETAILS
             ========================= */}

          <div className="col-12">
            <h4>Customer Details</h4>

            <hr />
          </div>

          {/* Name */}

          <div className="col-md-6 mb-3">
            <Form.Label>Customer Name</Form.Label>

            <Form.Control
              type="text"
              placeholder="Enter Customer Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Mobile */}

          <div className="col-md-6 mb-3">
            <Form.Label>Mobile Number</Form.Label>

            <Form.Control
              type="text"
              inputMode="numeric"
              placeholder="Enter 10 digit Mobile Number"
              value={mob}
              maxLength={10}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");

                setMob(value);
              }}
              required
            />

            <Form.Text className="text-muted">
              Enter exactly 10 digits.
            </Form.Text>
          </div>

          {/* DOB */}

          <div className="col-md-6 mb-3">
            <Form.Label>Date of Birth</Form.Label>

            <Form.Control
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          {/* Gender */}

          <div className="col-md-6 mb-3">
            <Form.Label>Gender</Form.Label>

            <Form.Select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="">Select Gender</option>

              <option value="Male">Male</option>

              <option value="Female">Female</option>

              <option value="Other">Other</option>
            </Form.Select>
          </div>

          {/* Occupation */}

          <div className="col-md-6 mb-3">
            <Form.Label>Occupation</Form.Label>

            <Form.Control
              type="text"
              placeholder="Occupation"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              required
            />
          </div>

          {/* RD Amount */}

          <div className="col-md-6 mb-3">
            <Form.Label>RD Amount</Form.Label>

            <Form.Control
              type="number"
              placeholder="RD Amount"
              value={rdAmount}
              onChange={(e) => setRdAmount(e.target.value)}
              required
            />
          </div>

          {/* Account Number */}

          <div className="col-md-6 mb-3">
            <Form.Label>Account Number</Form.Label>

            <Form.Control
              type="text"
              placeholder="Account Number"
              value={accno}
              onChange={(e) => setAccno(e.target.value)}
              required
            />
          </div>

          {/* Address */}

          <div className="col-12 mb-3">
            <Form.Label>Address</Form.Label>

            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Enter Address"
              value={addr}
              onChange={(e) => setAddr(e.target.value)}
              required
            />
          </div>

          {/* =========================
              KYC
             ========================= */}

          <div className="col-12 mt-3">
            <h4>KYC Details</h4>

            <hr />
          </div>

          {/* Aadhaar */}

          <div className="col-md-6 mb-3">
            <Form.Label>Aadhaar Number</Form.Label>

            <Form.Control
              type="text"
              placeholder="12 Digit Aadhaar"
              value={adharno}
              onChange={(e) => setAdharno(e.target.value)}
              required
            />
          </div>

          {/* PAN */}

          <div className="col-md-6 mb-3">
            <Form.Label>PAN Number</Form.Label>

            <Form.Control
              type="text"
              placeholder="ABCDE1234F"
              value={panno}
              onChange={(e) => setPanno(e.target.value)}
              required
            />
          </div>

          {/* =========================
              NOMINEE
             ========================= */}

          <div className="col-12 mt-3">
            <h4>Nominee Details</h4>

            <hr />
          </div>

          {/* Nominee Name */}

          <div className="col-md-6 mb-3">
            <Form.Label>Nominee Name</Form.Label>

            <Form.Control
              type="text"
              placeholder="Nominee Name"
              value={nomineeName}
              onChange={(e) => setNomineeName(e.target.value)}
              required
            />
          </div>

          {/* Nominee Aadhaar */}

          <div className="col-md-6 mb-3">
            <Form.Label>Nominee Aadhaar</Form.Label>

            <Form.Control
              type="text"
              placeholder="Nominee Aadhaar"
              value={nomineeAdharno}
              onChange={(e) => setNomineeAdharno(e.target.value)}
              required
            />
          </div>

          {/* Nominee PAN */}

          <div className="col-md-6 mb-3">
            <Form.Label>Nominee PAN</Form.Label>

            <Form.Control
              type="text"
              placeholder="Nominee PAN"
              value={npanno}
              onChange={(e) => setNpanno(e.target.value)}
              required
            />
          </div>

          {/* Nominee Address */}

          <div className="col-md-6 mb-3">
            <Form.Label>Nominee Address</Form.Label>

            <Form.Control
              type="text"
              placeholder="Nominee Address"
              value={naddr}
              onChange={(e) => setNaddr(e.target.value)}
              required
            />
          </div>

          {/* =========================
              LOGIN DETAILS
             ========================= */}

          <div className="col-12 mt-3">
            <h4>Customer Login Details</h4>

            <hr />
          </div>

          {/* Username */}

          <div className="col-md-6 mb-3">
            <Form.Label>Username</Form.Label>

            <Form.Control
              type="text"
              placeholder="Create Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}

          <div className="col-md-6 mb-3">
            <Form.Label>Password</Form.Label>

            <Form.Control
              type="password"
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Confirm Password */}

          <div className="col-md-6 mb-3">
            <Form.Label>Confirm Password</Form.Label>

            <Form.Control
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* =========================
              AGREEMENT
             ========================= */}

          <div className="col-12 mb-3 mt-3">
            <Form.Check
              type="checkbox"
              label="I Agree to all Terms & Conditions"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
          </div>

          {/* =========================
              SUBMIT
             ========================= */}

          <div className="col-12 text-center mt-3 mb-5">
            <Button type="submit" variant="success" className="submit-btn">
              Create RD Account
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}
