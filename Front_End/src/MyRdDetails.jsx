import { useEffect, useState } from "react";

// Central Axios configuration
// Backend URL comes from the .env file
import api from "./api/axiosConfig";

export default function MyRdDetails() {
  // =========================================
  // STATE
  // =========================================

  // Stores the customer's RD details
  const [rdDetails, setRdDetails] = useState(null);

  // Stores error message
  const [error, setError] = useState("");

  // =========================================
  // LOAD RD DETAILS WHEN PAGE OPENS
  // =========================================

  useEffect(() => {
    fetchRdDetails();
  }, []);

  // =========================================
  // GET CUSTOMER RD DETAILS
  // =========================================

  const fetchRdDetails = async () => {
    try {
      // Get JWT token from browser storage
      const token = localStorage.getItem("token");

      // Call Spring Boot RD details API
      // The base URL comes from axiosConfig.js
      const response = await api.get("/customer/rd", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Display response in browser console
      console.log("My RD Details:", response.data);

      // Store RD details
      setRdDetails(response.data);
    } catch (error) {
      // Display error in console
      console.log(error);

      // Display error message on page
      setError("Unable to load RD details.");
    }
  };

  // =========================================
  // ERROR SCREEN
  // =========================================

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  // =========================================
  // LOADING SCREEN
  // =========================================

  if (!rdDetails) {
    return (
      <div className="container mt-5">
        <h3>Loading RD details...</h3>
      </div>
    );
  }

  // =========================================
  // MAIN UI
  // =========================================

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">My RD Details</h1>

      {/* ========================= */}
      {/* PERSONAL DETAILS */}
      {/* ========================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>Personal Details</h3>
        </div>

        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Name:</strong> {rdDetails.name}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Mobile:</strong> {rdDetails.mob}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Date of Birth:</strong> {rdDetails.dob}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Gender:</strong> {rdDetails.gender}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Occupation:</strong> {rdDetails.occupation}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Address:</strong> {rdDetails.addr}
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* RD DETAILS */}
      {/* ========================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>RD Account Details</h3>
        </div>

        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>RID:</strong> {rdDetails.rid}
            </div>

            <div className="col-md-6 mb-3">
              <strong>RD Amount:</strong> ₹{rdDetails.rdAmount}
            </div>

            <div className="col-md-6 mb-3">
              <strong>RD Date:</strong> {rdDetails.rddate}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Account Number:</strong> {rdDetails.accno}
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* IDENTITY DETAILS */}
      {/* ========================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>Identity Details</h3>
        </div>

        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Aadhaar Number:</strong> {rdDetails.adharno}
            </div>

            <div className="col-md-6 mb-3">
              <strong>PAN Number:</strong> {rdDetails.panno}
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* NOMINEE DETAILS */}
      {/* ========================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>Nominee Details</h3>
        </div>

        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3">
              <strong>Nominee Name:</strong> {rdDetails.nomineeName}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Nominee Aadhaar:</strong> {rdDetails.nomineeAdharno}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Nominee PAN:</strong> {rdDetails.npanno}
            </div>

            <div className="col-md-6 mb-3">
              <strong>Nominee Address:</strong> {rdDetails.naddr}
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* AGREEMENT */}
      {/* ========================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>Agreement</h3>
        </div>

        <div className="card-body">
          {rdDetails.agree ? (
            <div className="alert alert-success mb-0">Agreement Accepted</div>
          ) : (
            <div className="alert alert-danger mb-0">
              Agreement Not Accepted
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
