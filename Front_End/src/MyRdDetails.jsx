import { useEffect, useState } from "react";
import axios from "axios";

export default function MyRdDetails() {
  const [rdDetails, setRdDetails] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRdDetails();
  }, []);

  const fetchRdDetails = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:8080/customer/rd", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("My RD Details:", response.data);

      setRdDetails(response.data);
    } catch (error) {
      console.log(error);
      setError("Unable to load RD details.");
    }
  };

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!rdDetails) {
    return (
      <div className="container mt-5">
        <h3>Loading RD details...</h3>
      </div>
    );
  }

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
