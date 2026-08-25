import { useState } from "react";

// Central Axios configuration
// Backend URL comes from the .env file
import api from "./api/axiosConfig";

export default function AdminLoanEligibility() {
  // =========================================
  // STATE
  // =========================================

  // Customer RID entered by admin
  const [rid, setRid] = useState("");

  // Successful eligibility result
  const [message, setMessage] = useState("");

  // Error message
  const [error, setError] = useState("");

  // Get JWT token from browser storage
  const token = localStorage.getItem("token");

  // =========================================
  // CHECK CUSTOMER ELIGIBILITY
  // =========================================

  const checkEligibility = async () => {
    // Make sure admin entered an RID
    if (!rid) {
      setError("Please enter RID.");

      return;
    }

    try {
      /*
       * ADMIN loan eligibility API
       *
       * We use the central Axios configuration.
       *
       * The backend URL is taken from .env
       * instead of writing localhost:8080 here.
       */

      const response = await api.get(`/admin/loan-eligibility/${rid}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Store successful result
      setMessage(response.data);

      // Clear previous error
      setError("");
    } catch (error) {
      // Display error in console
      console.log(error);

      // Clear previous result
      setMessage("");

      // Display error message
      setError("Unable to check loan eligibility.");
    }
  };

  // =========================================
  // UI
  // =========================================

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Loan Eligibility</h1>

      <div className="card shadow p-4">
        <h4>Check Customer Eligibility</h4>

        {/* ========================================= */}
        {/* RID INPUT + CHECK BUTTON */}
        {/* ========================================= */}

        <div className="input-group mt-3">
          <input
            type="number"
            className="form-control"
            placeholder="Enter Customer RID"
            value={rid}
            onChange={(e) => setRid(e.target.value)}
          />

          <button className="btn btn-warning" onClick={checkEligibility}>
            Check
          </button>
        </div>

        {/* ========================================= */}
        {/* ERROR MESSAGE */}
        {/* ========================================= */}

        {error && <div className="alert alert-danger mt-4">{error}</div>}

        {/* ========================================= */}
        {/* ELIGIBILITY RESULT */}
        {/* ========================================= */}

        {message && (
          <div className="alert alert-info mt-4">
            <strong>Result:</strong>

            <br />

            {message}
          </div>
        )}
      </div>
    </div>
  );
}
