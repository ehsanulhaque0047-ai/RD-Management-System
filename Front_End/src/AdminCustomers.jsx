import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // =========================================
  // GET ALL CUSTOMERS
  // =========================================

  const fetchCustomers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCustomers(response.data);
      setError("");
    } catch (error) {
      console.log(error);

      setError("Unable to load customers.");
    }
  };

  // Load customers when page opens
  useEffect(() => {
    fetchCustomers();
  }, []);

  // =========================================
  // SEARCH CUSTOMER BY RID
  // =========================================

  const handleSearch = () => {
    if (!searchRid) {
      fetchCustomers();

      return;
    }

    const customer = customers.find(
      (item) => String(item.rid) === String(searchRid),
    );

    if (customer) {
      setSelectedCustomer(customer);
      setError("");
    } else {
      setSelectedCustomer(null);

      setError("Customer with this RID not found.");
    }
  };

  // =========================================
  // DELETE CUSTOMER
  // =========================================

  const handleDelete = async (rid) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/delete/${rid}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Customer deleted successfully.");

      setSelectedCustomer(null);

      fetchCustomers();
    } catch (error) {
      console.log(error);

      alert("Unable to delete customer.");
    }
  };

  // =========================================
  // UPDATE CUSTOMER
  // =========================================

  const handleChange = (event) => {
    setSelectedCustomer({
      ...selectedCustomer,
      [event.target.name]: event.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:8080/update/${selectedCustomer.rid}`,
        selectedCustomer,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      alert("Customer updated successfully.");

      fetchCustomers();
    } catch (error) {
      console.log(error);

      alert("Unable to update customer.");
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Customer Management</h1>

      {/* ERROR */}

      {error && <div className="alert alert-danger">{error}</div>}

      {/* ========================================= */}
      {/* CUSTOMER LIST */}
      {/* ========================================= */}

      {!selectedCustomer && customers.length > 0 && (
        <div className="card shadow">
          <div className="card-body">
            <h4 className="mb-3">All Customers</h4>

            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>RID</th>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>RD Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.rid}>
                      <td>{customer.rid}</td>

                      <td>{customer.name}</td>

                      <td>{customer.mob}</td>

                      <td>₹{customer.rdAmount}</td>

                      <td>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => setSelectedCustomer(customer)}
                        >
                          View / Edit
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(customer.rid)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================= */}
      {/* CUSTOMER COMPLETE DETAILS */}
      {/* ========================================= */}

      {selectedCustomer && (
        <div className="card shadow">
          <div className="card-header">
            <h3>Customer / RD Details</h3>
          </div>

          <div className="card-body">
            <div className="row">
              {/* RID */}

              <div className="col-md-6 mb-3">
                <label className="form-label">RID</label>

                <input
                  className="form-control"
                  value={selectedCustomer.rid || ""}
                  disabled
                />
              </div>

              {/* NAME */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Name</label>

                <input
                  name="name"
                  className="form-control"
                  value={selectedCustomer.name || ""}
                  onChange={handleChange}
                />
              </div>

              {/* ADDRESS */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Address</label>

                <input
                  name="addr"
                  className="form-control"
                  value={selectedCustomer.addr || ""}
                  onChange={handleChange}
                />
              </div>

              {/* MOBILE */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Mobile</label>

                <input
                  name="mob"
                  className="form-control"
                  value={selectedCustomer.mob || ""}
                  onChange={handleChange}
                />
              </div>

              {/* DOB */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Date of Birth</label>

                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  value={selectedCustomer.dob || ""}
                  onChange={handleChange}
                />
              </div>

              {/* GENDER */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Gender</label>

                <input
                  name="gender"
                  className="form-control"
                  value={selectedCustomer.gender || ""}
                  onChange={handleChange}
                />
              </div>

              {/* RD AMOUNT */}

              <div className="col-md-6 mb-3">
                <label className="form-label">RD Amount</label>

                <input
                  type="number"
                  name="rdAmount"
                  className="form-control"
                  value={selectedCustomer.rdAmount || ""}
                  onChange={handleChange}
                />
              </div>

              {/* RD DATE */}

              <div className="col-md-6 mb-3">
                <label className="form-label">RD Date</label>

                <input
                  type="date"
                  name="rddate"
                  className="form-control"
                  value={selectedCustomer.rddate || ""}
                  disabled
                />
              </div>

              {/* OCCUPATION */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Occupation</label>

                <input
                  name="occupation"
                  className="form-control"
                  value={selectedCustomer.occupation || ""}
                  onChange={handleChange}
                />
              </div>

              {/* ACCOUNT NUMBER */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Account Number</label>

                <input
                  name="accno"
                  className="form-control"
                  value={selectedCustomer.accno || ""}
                  onChange={handleChange}
                />
              </div>

              {/* AADHAAR */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Aadhaar Number</label>

                <input
                  name="adharno"
                  className="form-control"
                  value={selectedCustomer.adharno || ""}
                  onChange={handleChange}
                />
              </div>

              {/* PAN */}

              <div className="col-md-6 mb-3">
                <label className="form-label">PAN Number</label>

                <input
                  name="panno"
                  className="form-control"
                  value={selectedCustomer.panno || ""}
                  onChange={handleChange}
                />
              </div>

              {/* NOMINEE NAME */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Nominee Name</label>

                <input
                  name="nomineeName"
                  className="form-control"
                  value={selectedCustomer.nomineeName || ""}
                  onChange={handleChange}
                />
              </div>

              {/* NOMINEE AADHAAR */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Nominee Aadhaar</label>

                <input
                  name="nomineeAdharno"
                  className="form-control"
                  value={selectedCustomer.nomineeAdharno || ""}
                  onChange={handleChange}
                />
              </div>

              {/* NOMINEE PAN */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Nominee PAN</label>

                <input
                  name="npanno"
                  className="form-control"
                  value={selectedCustomer.npanno || ""}
                  onChange={handleChange}
                />
              </div>

              {/* NOMINEE ADDRESS */}

              <div className="col-md-6 mb-3">
                <label className="form-label">Nominee Address</label>

                <input
                  name="naddr"
                  className="form-control"
                  value={selectedCustomer.naddr || ""}
                  onChange={handleChange}
                />
              </div>

              {/* ================================= */}
              {/* BUTTONS */}
              {/* ================================= */}

              <div className="mt-3">
                <button className="btn btn-success me-2" onClick={handleUpdate}>
                  Update Customer
                </button>

                <button
                  className="btn btn-danger me-2"
                  onClick={() => handleDelete(selectedCustomer.rid)}
                >
                  Delete Customer
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedCustomer(null)}
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
