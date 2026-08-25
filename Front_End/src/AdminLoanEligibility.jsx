import { useState } from "react";
import axios from "axios";

export default function AdminLoanEligibility() {
  const [rid, setRid] = useState("");

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // =========================================
  // CHECK CUSTOMER ELIGIBILITY
  // =========================================

  const checkEligibility = async () => {
    if (!rid) {
      setError("Please enter RID.");

      return;
    }

    try {
      /*
       * We will connect this to an ADMIN
       * backend endpoint.
       *
       * This endpoint will be added next
       * because our current loan API uses
       * the logged-in USER's JWT.
       */

      const response = await axios.get(
        `http://localhost:8080/admin/loan-eligibility/${rid}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setMessage(response.data);
      setError("");
    } catch (error) {
      console.log(error);

      setMessage("");

      setError("Unable to check loan eligibility.");
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Loan Eligibility</h1>

      <div className="card shadow p-4">
        <h4>Check Customer Eligibility</h4>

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

        {/* ERROR */}

        {error && <div className="alert alert-danger mt-4">{error}</div>}

        {/* RESULT */}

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
