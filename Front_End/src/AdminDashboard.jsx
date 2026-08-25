import { useNavigate } from "react-router-dom";
import "./AdminCustomer.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid admin-customer-page">
      {/* ============================= */}
      {/* PAGE TITLE */}
      {/* ============================= */}

      <h1 className="text-center">Admin Dashboard</h1>

      <div className="row g-4">
        {/* ============================= */}
        {/* CUSTOMER MANAGEMENT */}
        {/* ============================= */}

        <div className="col-md-4">
          <div className="card text-center h-100">
            <h4>Customer Management</h4>

            <p>View, update and delete complete customer and RD details.</p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/customers")}
            >
              Manage Customers
            </button>
          </div>
        </div>

        {/* ============================= */}
        {/* PASSBOOK MANAGEMENT */}
        {/* ============================= */}

        <div className="col-md-4">
          <div className="card text-center h-100">
            <h4>Passbook Management</h4>

            <p>View all customer passbooks and installments.</p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/passbooks")}
            >
              Manage Passbooks
            </button>
          </div>
        </div>

        {/* ============================= */}
        {/* LOAN ELIGIBILITY */}
        {/* ============================= */}

        <div className="col-md-4">
          <div className="card text-center h-100">
            <h4>Loan Eligibility</h4>

            <p>Check customer loan eligibility using RID.</p>

            <button
              className="btn btn-warning"
              onClick={() => navigate("/admin/loan-eligibility")}
            >
              Check Eligibility
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
