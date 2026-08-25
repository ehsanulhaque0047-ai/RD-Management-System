import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Customer Dashboard</h1>

      <div className="row g-4">
        {/* My RD Details */}
        <div className="col-md-4">
          <div className="card shadow p-4 text-center h-100">
            <h4>My RD Details</h4>

            <p>View your RD account information.</p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/user/rd-details")}
            >
              View RD Details
            </button>
          </div>
        </div>

        {/* My Passbook */}
        <div className="col-md-4">
          <div className="card shadow p-4 text-center h-100">
            <h4>My Passbook</h4>

            <p>View your monthly installment history.</p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/user/passbook")}
            >
              View Passbook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
