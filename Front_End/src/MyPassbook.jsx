import { useEffect, useState } from "react";

// Central Axios configuration
// The backend URL comes from .env
import api from "./api/axiosConfig";

export default function MyPassbook() {
  // =========================================
  // STATE
  // =========================================

  // Store customer's passbook records
  const [passbook, setPassbook] = useState([]);

  // Store general error message
  const [error, setError] = useState("");

  // Store loan eligibility message
  const [loanEligibility, setLoanEligibility] = useState("");

  // Store loading state
  const [loading, setLoading] = useState(true);

  // Store payment / withdrawal processing state
  const [processing, setProcessing] = useState(false);

  // Store the early withdrawal result
  const [withdrawalMessage, setWithdrawalMessage] = useState("");

  // =========================================
  // RD STATUS CALCULATIONS
  // =========================================

  // Number of installments already paid
  const installmentsPaid = passbook.length;

  // RD duration = 12 months
  const installmentsRemaining = Math.max(0, 12 - installmentsPaid);

  // =========================================
  // TOTAL AMOUNT PAID
  // =========================================

  const totalAmountPaid = passbook.reduce(
    (total, item) => total + Number(item.rdAmount || 0),
    0,
  );

  // =========================================
  // SETTLEMENT CALCULATION
  // =========================================

  const settlementBonus = installmentsPaid >= 12 ? totalAmountPaid * 0.15 : 0;

  const settlementAmount = totalAmountPaid + settlementBonus;

  // =========================================
  // TOTAL FINE
  // =========================================

  const totalFine = passbook.reduce(
    (total, item) => total + Number(item.fineAmt || 0),
    0,
  );

  // =========================================
  // CHECK RD SETTLEMENT
  // =========================================

  const isSettled = passbook.some((item) => Number(item.flag) === 1);

  // =========================================
  // RD STATUS
  // =========================================

  const rdStatus = withdrawalMessage
    ? "WITHDRAWN"
    : isSettled || installmentsPaid >= 12
      ? "SETTLED"
      : "ACTIVE";

  // =========================================
  // GET RID
  // =========================================

  const rid = passbook.length > 0 ? passbook[0].rid : null;

  // =========================================
  // LOAD DATA WHEN PAGE OPENS
  // =========================================

  useEffect(() => {
    fetchPassbook();
    fetchLoanEligibility();
  }, []);

  // =========================================
  // GET CUSTOMER PASSBOOK
  // =========================================

  const fetchPassbook = async () => {
    try {
      setLoading(true);

      // Get JWT token from browser storage
      const token = localStorage.getItem("token");

      // Call Spring Boot customer passbook API
      // Base URL comes automatically from axiosConfig.js
      const response = await api.get("/customer/passbook", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("My Passbook:", response.data);

      // Store passbook records
      setPassbook(response.data);

      // Clear previous error
      setError("");
    } catch (error) {
      console.log("Passbook Error:", error);

      // Handle expired/invalid JWT
      if (error.response?.status === 403) {
        setError("Session expired. Please logout and login again.");
      } else {
        setError("Unable to load passbook.");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // GET LOAN ELIGIBILITY
  // =========================================

  const fetchLoanEligibility = async () => {
    try {
      // Get JWT token
      const token = localStorage.getItem("token");

      // Call Spring Boot loan eligibility API
      const response = await api.get("/customer/loan-eligibility", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Loan Eligibility:", response.data);

      // Store eligibility message
      setLoanEligibility(response.data);
    } catch (error) {
      console.log("Loan Eligibility Error:", error);

      if (error.response?.status === 403) {
        setLoanEligibility("Session expired. Please login again.");
      } else {
        setLoanEligibility("Unable to check loan eligibility.");
      }
    }
  };

  // =========================================
  // RAZORPAY PAYMENT
  // =========================================

  /*
   * Payment flow:
   *
   * 1. Create Razorpay order through Spring Boot
   * 2. Open Razorpay Checkout
   * 3. Receive payment response
   * 4. Send payment details to backend
   * 5. Backend verifies the payment
   */

  const handlePayInstallment = async () => {
    // -----------------------------------------
    // CHECK RID
    // -----------------------------------------

    if (!rid) {
      alert("RID not found.");

      return;
    }

    // -----------------------------------------
    // DON'T ALLOW PAYMENT AFTER SETTLEMENT
    // -----------------------------------------

    if (isSettled) {
      alert("This RD is already settled.");

      return;
    }

    // -----------------------------------------
    // DON'T ALLOW MORE THAN 12 INSTALLMENTS
    // -----------------------------------------

    if (installmentsPaid >= 12) {
      alert("RD is already completed.");

      return;
    }

    try {
      setProcessing(true);

      // -----------------------------------------
      // GET JWT TOKEN
      // -----------------------------------------

      const token = localStorage.getItem("token");

      // -----------------------------------------
      // STEP 1
      // CREATE RAZORPAY ORDER
      // -----------------------------------------

      // IMPORTANT:
      // We now use api.post().
      // The base URL comes from .env.

      const response = await api.post(
        `/payment/create-order/${rid}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log("Razorpay Order Response:", response.data);

      // -----------------------------------------
      // BACKEND CURRENTLY RETURNS STRING
      // -----------------------------------------

      let order = response.data;

      // Backend normally returns a Razorpay order object.
      // If it returns JSON as text, parse it safely.
      // If it returns plain text, show that text instead of
      // producing an "Unexpected token" JSON parsing error.

      if (typeof order === "string") {
        try {
          order = JSON.parse(order);
        } catch {
          throw new Error(order);
        }
      }

      // -----------------------------------------
      // GET RAZORPAY ORDER ID
      // -----------------------------------------

      const razorpayOrderId = order.id;

      // -----------------------------------------
      // CHECK ORDER ID
      // -----------------------------------------

      if (!razorpayOrderId) {
        throw new Error("Razorpay Order ID was not received.");
      }

      console.log("Razorpay Order ID:", razorpayOrderId);

      // -----------------------------------------
      // CHECK RAZORPAY SCRIPT
      // -----------------------------------------

      if (!window.Razorpay) {
        throw new Error("Razorpay Checkout script is not loaded.");
      }

      // -----------------------------------------
      // CHECK FRONTEND RAZORPAY KEY
      // -----------------------------------------

      // Only the PUBLIC Razorpay Key ID is used here.
      // The Razorpay Secret MUST remain on the Spring Boot backend.

      const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!razorpayKeyId) {
        throw new Error(
          "Razorpay Key ID is missing. Configure VITE_RAZORPAY_KEY_ID in the React environment.",
        );
      }

      // =========================================
      // STEP 2
      // RAZORPAY CHECKOUT OPTIONS
      // =========================================

      const options = {
        // ---------------------------------------
        // RAZORPAY TEST KEY ID
        // ---------------------------------------

        // Public Razorpay TEST Key ID.
        // NEVER put the Razorpay SECRET here.
        // Secret remains inside Spring Boot.

        key: razorpayKeyId,

        // ---------------------------------------
        // AMOUNT
        // ---------------------------------------

        // Razorpay amount is in paise.
        // Example:
        // 300000 paise = ₹3000

        amount: order.amount,

        // ---------------------------------------
        // CURRENCY
        // ---------------------------------------

        currency: order.currency || "INR",

        // ---------------------------------------
        // RAZORPAY ORDER ID
        // ---------------------------------------

        order_id: razorpayOrderId,

        // =======================================
        // PAYMENT METHOD DISPLAY
        // =======================================

        config: {
          display: {
            blocks: {
              payment_methods: {
                name: "Payment Methods",

                instruments: [
                  // UPI
                  {
                    method: "upi",
                  },

                  // CARD
                  {
                    method: "card",
                  },

                  // NETBANKING
                  {
                    method: "netbanking",
                  },

                  // WALLET
                  {
                    method: "wallet",
                  },
                ],
              },
            },

            sequence: ["block.payment_methods"],

            preferences: {
              show_default_blocks: false,
            },
          },
        },

        // ---------------------------------------
        // APPLICATION INFORMATION
        // ---------------------------------------

        name: "RD Banking System",

        description: "RD Monthly Installment",

        // ---------------------------------------
        // PREFILL CUSTOMER DETAILS
        // ---------------------------------------

        prefill: {
          name: "",

          email: "",

          contact: "",
        },

        // ---------------------------------------
        // ADDITIONAL INFORMATION
        // ---------------------------------------

        notes: {
          rid: String(rid),

          purpose: "RD_INSTALLMENT",
        },

        // =======================================
        // PAYMENT SUCCESS
        // =======================================

        handler: async function (paymentResponse) {
          console.log("Razorpay Payment Response:", paymentResponse);

          try {
            // Get JWT token
            const token = localStorage.getItem("token");

            // -----------------------------------------
            // SEND PAYMENT DETAILS TO BACKEND
            // -----------------------------------------

            /*
             * Backend verifies:
             *
             * 1. razorpay_order_id
             * 2. razorpay_payment_id
             * 3. razorpay_signature
             *
             * Only after successful verification
             * will the installment be saved.
             */

            const verifyResponse = await api.post(
              `/payment/verify/${rid}`,
              null,
              {
                params: {
                  razorpay_order_id: paymentResponse.razorpay_order_id,

                  razorpay_payment_id: paymentResponse.razorpay_payment_id,

                  razorpay_signature: paymentResponse.razorpay_signature,
                },

                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            // -----------------------------------------
            // PAYMENT VERIFIED
            // -----------------------------------------

            console.log("Payment Verification:", verifyResponse.data);

            alert(verifyResponse.data);

            // Refresh passbook
            await fetchPassbook();

            // Refresh loan eligibility
            await fetchLoanEligibility();
          } catch (error) {
            console.log("Payment Verification Error:", error);

            alert(
              error.response?.data ||
                error.message ||
                "Payment verification failed.",
            );
          } finally {
            setProcessing(false);
          }
        },

        // =======================================
        // CHECKOUT CLOSED
        // =======================================

        modal: {
          ondismiss: function () {
            console.log("Razorpay Checkout closed.");

            setProcessing(false);
          },
        },
      };

      // =========================================
      // STEP 3
      // OPEN RAZORPAY CHECKOUT
      // =========================================

      const razorpay = new window.Razorpay(options);

      // -----------------------------------------
      // PAYMENT FAILED EVENT
      // -----------------------------------------

      razorpay.on("payment.failed", function (response) {
        console.log("Razorpay Payment Failed:", response);

        alert(
          "Payment failed.\n\n" +
            (response.error?.description || "Please try again."),
        );

        setProcessing(false);
      });

      // -----------------------------------------
      // OPEN PAYMENT WINDOW
      // -----------------------------------------

      razorpay.open();
    } catch (error) {
      console.log("Razorpay Payment Error:", error);

      // Handle JWT error
      if (error.response?.status === 403) {
        alert("Session expired. Please logout and login again.");
      } else {
        alert(
          error.response?.data ||
            error.message ||
            "Unable to create payment order.",
        );
      }

      setProcessing(false);
    }
  };

  // =========================================
  // EARLY WITHDRAWAL
  // =========================================

  const handleEarlyWithdrawal = async () => {
    // Check RID
    if (!rid) {
      alert("RID not found.");

      return;
    }

    // Don't allow withdrawal after settlement
    if (isSettled) {
      alert("This RD is already settled.");

      return;
    }

    // Don't allow withdrawal after 12 installments
    if (installmentsPaid >= 12) {
      alert("RD is already completed. Settlement applies.");

      return;
    }

    // Confirmation
    const confirmWithdrawal = window.confirm(
      "Are you sure you want to withdraw your RD before settlement?\n\n" +
        "You will receive only 50% of the principal amount paid.",
    );

    if (!confirmWithdrawal) {
      return;
    }

    try {
      setProcessing(true);

      // Get JWT token
      const token = localStorage.getItem("token");

      // -----------------------------------------
      // EARLY WITHDRAWAL API
      // -----------------------------------------

      const response = await api.post(
        `/installment/withdraw/${rid}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // =========================================
      // WITHDRAWAL SUCCESS
      // =========================================

      setWithdrawalMessage(response.data);

      alert("EARLY WITHDRAWAL SUCCESSFUL!\n\n" + response.data);

      // Refresh passbook
      await fetchPassbook();

      // Refresh loan eligibility
      await fetchLoanEligibility();
    } catch (error) {
      console.log("Withdrawal Error:", error);

      if (error.response?.status === 403) {
        alert("Session expired. Please logout and login again.");
      } else {
        alert(error.response?.data || "Unable to withdraw RD.");
      }
    } finally {
      setProcessing(false);
    }
  };

  // =========================================
  // LOADING SCREEN
  // =========================================

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading passbook...</h3>
      </div>
    );
  }

  // =========================================
  // MAIN UI
  // =========================================

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">My Passbook</h1>

      {/* ========================================= */}
      {/* ERROR MESSAGE */}
      {/* ========================================= */}

      {error && <div className="alert alert-danger">{error}</div>}

      {/* ========================================= */}
      {/* RD STATUS */}
      {/* ========================================= */}

      <div className="card shadow mb-4">
        <div className="card-header">
          <h3>RD Status</h3>
        </div>

        <div className="card-body">
          <div className="row">
            {/* INSTALLMENTS PAID */}

            <div className="col-md-4 mb-3">
              <strong>Installments Paid:</strong>

              <br />

              {installmentsPaid}
            </div>

            {/* INSTALLMENTS REMAINING */}

            <div className="col-md-4 mb-3">
              <strong>Installments Remaining:</strong>

              <br />

              {installmentsRemaining}
            </div>

            {/* RD STATUS */}

            <div className="col-md-4 mb-3">
              <strong>RD Status:</strong>

              <br />

              {rdStatus}
            </div>

            {/* TOTAL AMOUNT PAID */}

            <div className="col-md-4 mb-3">
              <strong>Total Amount Paid:</strong>
              <br />₹{totalAmountPaid}
            </div>

            {/* TOTAL FINE */}

            <div className="col-md-4 mb-3">
              <strong>Total Fine:</strong>
              <br />₹{totalFine}
            </div>

            {/* LOAN ELIGIBILITY */}

            <div className="col-md-4 mb-3">
              <strong>Loan Eligibility:</strong>

              <br />

              {loanEligibility}
            </div>

            {/* ========================================= */}
            {/* PAY INSTALLMENT */}
            {/* ========================================= */}

            <div className="col-md-4 mb-3">
              <button
                className="btn btn-success"
                onClick={handlePayInstallment}
                disabled={isSettled || installmentsPaid >= 12 || processing}
              >
                {processing
                  ? "Processing..."
                  : isSettled || installmentsPaid >= 12
                    ? "RD Settled"
                    : "Pay Installment"}
              </button>
            </div>

            {/* ========================================= */}
            {/* EARLY WITHDRAWAL */}
            {/* ========================================= */}

            {!isSettled && installmentsPaid < 12 && (
              <div className="col-md-4 mb-3">
                <button
                  className="btn btn-danger"
                  onClick={handleEarlyWithdrawal}
                  disabled={processing}
                >
                  {processing ? "Processing..." : "Early Withdrawal"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* BONUS INFORMATION */}
      {/* ========================================= */}

      {!isSettled && installmentsPaid < 12 && (
        <div className="alert alert-info">
          <strong>Complete 12 installments and get 15% extra.</strong>
        </div>
      )}

      {/* ========================================= */}
      {/* SETTLEMENT INFORMATION */}
      {/* ========================================= */}

      {isSettled && installmentsPaid >= 12 && (
        <div className="alert alert-success">
          <strong>RD Settled Successfully</strong>

          <hr />

          <p>
            Principal Amount:
            <strong>₹{totalAmountPaid.toFixed(2)}</strong>
          </p>

          <p>
            15% Bonus:
            <strong>₹{settlementBonus.toFixed(2)}</strong>
          </p>

          <p>
            Final Settlement Amount:
            <strong>₹{settlementAmount.toFixed(2)}</strong>
          </p>

          <p className="mb-0">Your RD has been permanently settled.</p>
        </div>
      )}

      {/* ========================================= */}
      {/* EARLY WITHDRAWAL RESULT */}
      {/* ========================================= */}

      {withdrawalMessage && (
        <div className="alert alert-success">
          <h4>Early Withdrawal Successful</h4>

          <hr />

          <p className="mb-2">
            <strong>Result:</strong>
          </p>

          <p className="mb-0">{withdrawalMessage}</p>

          <p className="mt-3 mb-0">
            <strong>RD Status: WITHDRAWN</strong>
          </p>
        </div>
      )}

      {/* ========================================= */}
      {/* EARLY WITHDRAWAL INFORMATION */}
      {/* ========================================= */}

      {!isSettled && installmentsPaid > 0 && installmentsPaid < 12 && (
        <div className="alert alert-warning">
          <strong>Early Withdrawal Rule:</strong>
          <br />
          If you withdraw before completing 12 installments, you will receive
          only <strong>50%</strong> of your principal amount paid.
        </div>
      )}

      {/* ========================================= */}
      {/* PASSBOOK TABLE */}
      {/* ========================================= */}

      {passbook.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Installment No.</th>

                <th>RD Amount</th>

                <th>RD Date</th>

                <th>Late Days</th>

                <th>Fine Amount</th>

                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {passbook.map((item) => (
                <tr key={item.pid}>
                  <td>{item.installmentNo}</td>

                  <td>₹{item.rdAmount}</td>

                  <td>{item.rddate}</td>

                  <td>{item.lateDay}</td>

                  <td>₹{item.fineAmt}</td>

                  <td>{Number(item.flag) === 0 ? "Active" : "Settled"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !error && <p>No passbook records found.</p>
      )}
    </div>
  );
}
