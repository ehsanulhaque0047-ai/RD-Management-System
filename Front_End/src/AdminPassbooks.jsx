import { useState } from "react";

// Central Axios configuration
// Backend URL comes from the .env file
import api from "./api/axiosConfig";

export default function AdminPassbooks() {
  // =========================================
  // STATE
  // =========================================

  // Store passbook records
  const [passbooks, setPassbooks] = useState([]);

  // Store RID entered by admin
  const [rid, setRid] = useState("");

  // Store error message
  const [error, setError] = useState("");

  // =========================================
  // GET ALL PASSBOOKS
  // =========================================

  const fetchAllPassbooks = async () => {
    try {
      // Get latest JWT token
      const token = localStorage.getItem("token");

      // Call ADMIN - View All Passbooks API
      // Base URL is automatically taken from .env
      const response = await api.get("/admin/passbooks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("All Passbooks:", response.data);

      // Store passbook data
      setPassbooks(response.data);

      // Clear old error
      setError("");
    } catch (error) {
      console.log("View All Passbooks Error:", error);

      // Clear table
      setPassbooks([]);

      // Show error
      setError("Unable to load passbooks.");
    }
  };

  // =========================================
  // GET CUSTOMER PASSBOOK BY RID
  // =========================================

  const fetchCustomerPassbook = async () => {
    // Check whether RID was entered
    if (!rid) {
      setError("Please enter RID.");

      return;
    }

    try {
      // Get latest JWT token
      const token = localStorage.getItem("token");

      // Call ADMIN - Passbook By RID API
      // Base URL is automatically taken from .env
      const response = await api.get(`/admin/passbook/${rid}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Customer Passbook:", response.data);

      // Store customer's passbook
      setPassbooks(response.data);

      // Clear error
      setError("");
    } catch (error) {
      console.log("Customer Passbook Error:", error);

      // Clear table
      setPassbooks([]);

      // Show error
      setError("Unable to find customer passbook.");
    }
  };

  // =========================================
  // CLEAR SEARCH
  // =========================================

  const clearSearch = () => {
    // Clear RID input
    setRid("");

    // Clear passbook table
    setPassbooks([]);

    // Clear error
    setError("");
  };

  // =========================================
  // UI
  // =========================================

  return (
    <div className="container mt-5">
      {/* ========================================= */}
      {/* PAGE TITLE */}
      {/* ========================================= */}

      <h1 className="text-center mb-4">Passbook Management</h1>

      {/* ========================================= */}
      {/* SEARCH SECTION */}
      {/* ========================================= */}

      <div className="card shadow p-4 mb-4">
        <h4>Customer Passbook</h4>

        <div className="input-group mt-3">
          {/* RID INPUT */}

          <input
            type="number"
            className="form-control"
            placeholder="Enter Customer RID"
            value={rid}
            onChange={(e) => setRid(e.target.value)}
          />

          {/* SEARCH BUTTON */}

          <button className="btn btn-primary" onClick={fetchCustomerPassbook}>
            Search
          </button>

          {/* VIEW ALL BUTTON */}

          <button className="btn btn-secondary" onClick={fetchAllPassbooks}>
            View All
          </button>

          {/* CLEAR BUTTON */}

          <button className="btn btn-outline-danger" onClick={clearSearch}>
            Clear
          </button>
        </div>
      </div>

      {/* ========================================= */}
      {/* ERROR MESSAGE */}
      {/* ========================================= */}

      {error && <div className="alert alert-danger">{error}</div>}

      {/* ========================================= */}
      {/* PASSBOOK TABLE */}
      {/* ========================================= */}

      {passbooks.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                {/* Customer RID */}

                <th>RID</th>

                {/* Customer Name */}

                <th>Name</th>

                {/* Account Number */}

                <th>Account No.</th>

                {/* Passbook ID */}

                <th>PID</th>

                {/* Installment Number */}

                <th>Installment No.</th>

                {/* RD Amount */}

                <th>RD Amount</th>

                {/* Payment Date */}

                <th>RD Date</th>

                {/* Late Days */}

                <th>Late Days</th>

                {/* Fine */}

                <th>Fine</th>

                {/* Status */}

                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {passbooks.map((item) => (
                <tr key={item.pid}>
                  {/* ================================= */}
                  {/* RID */}
                  {/* ================================= */}

                  <td>{item.rid}</td>

                  {/* ================================= */}
                  {/* CUSTOMER NAME */}
                  {/* ================================= */}

                  <td>{item.name}</td>

                  {/* ================================= */}
                  {/* ACCOUNT NUMBER */}
                  {/* ================================= */}

                  <td>{item.accno}</td>

                  {/* ================================= */}
                  {/* PASSBOOK ID */}
                  {/* ================================= */}

                  <td>{item.pid}</td>

                  {/* ================================= */}
                  {/* INSTALLMENT NUMBER */}
                  {/* ================================= */}

                  <td>{item.installmentNo}</td>

                  {/* ================================= */}
                  {/* RD AMOUNT */}
                  {/* ================================= */}

                  <td>₹{item.rdAmount}</td>

                  {/* ================================= */}
                  {/* RD DATE */}
                  {/* ================================= */}

                  <td>{item.rddate}</td>

                  {/* ================================= */}
                  {/* LATE DAYS */}
                  {/* ================================= */}

                  <td>{item.lateDay}</td>

                  {/* ================================= */}
                  {/* FINE */}
                  {/* ================================= */}

                  <td>₹{item.fineAmt}</td>

                  {/* ================================= */}
                  {/* STATUS */}
                  {/* ================================= */}

                  <td>{item.flag === 0 ? "Active" : "Settled"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        // Show this when no records are available
        !error && <p className="text-center">No passbook records found.</p>
      )}
    </div>
  );
}
