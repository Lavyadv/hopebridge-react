import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Donate.css";

function Donate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    amount: "",
    campaign: "",
  });
  const [campaigns, setCampaigns] = useState([]);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState(null);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
      const res = await fetch(`${apiUrl}/api/campaigns`);
      const data = await res.json();
      setCampaigns(data);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, amount } = form;
    if (!name || !email || !amount) {
      alert("Please fill all required fields!");
      return;
    }

    setPaymentModalOpen(true);
  };

  const processPayment = async () => {
    setPaymentProcessing(true);
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
      const res = await fetch(`${apiUrl}/api/donate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          amount: parseFloat(form.amount),
          campaign: form.campaign || null,
        }),
      });

      const data = await res.json();

      if (data.paymentStatus === "Completed") {
        setPaymentInfo(data);
        setTimeout(() => {
          navigate("/thankyou", {
            state: { donation: data.donation, invoice: data.invoiceNumber },
          });
        }, 2000);
      } else {
        alert("❌ Payment failed. Please try again.");
        setPaymentModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please try again.");
      setPaymentModalOpen(false);
    } finally {
      setPaymentProcessing(false);
    }
  };

  return (
    <div className="donate-container">
      <div className="donate-wrapper">
        <h1>Make a Donation</h1>
        <p className="donate-subtitle">
          Change a child's world—every small act builds hope, smiles, and a
          brighter future.
        </p>

        <form onSubmit={handleSubmit} className="donation-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Donation Amount ($) *</label>
            <input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={form.amount}
              onChange={handleChange}
              required
              min="1"
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label htmlFor="campaign">Campaign (Optional)</label>
            <select id="campaign" value={form.campaign} onChange={handleChange}>
              <option value="">General Donation</option>
              {campaigns.map((campaign) => (
                <option key={campaign._id} value={campaign._id}>
                  {campaign.title} - Goal: ${campaign.goal}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="donate-btn"
            disabled={paymentProcessing}
          >
            {paymentProcessing ? "Processing..." : "Proceed to Payment"}
          </button>
        </form>
      </div>

      {/* Payment Gateway Modal */}
      {paymentModalOpen && (
        <div
          className="payment-modal-overlay"
          onClick={() => !paymentProcessing && setPaymentModalOpen(false)}
        >
          <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setPaymentModalOpen(false)}
              disabled={paymentProcessing}
            >
              ✕
            </button>

            <div className="payment-header">
              <h2>💳 Payment Gateway</h2>
              <p className="payment-subtitle">
                Dummy Payment Gateway for Testing
              </p>
            </div>

            <div className="payment-details">
              <div className="detail-item">
                <span className="label">Donor:</span>
                <span className="value">{form.name}</span>
              </div>
              <div className="detail-item">
                <span className="label">Email:</span>
                <span className="value">{form.email}</span>
              </div>
              <div className="detail-item highlight">
                <span className="label">Amount:</span>
                <span className="value">
                  ${parseFloat(form.amount).toFixed(2)}
                </span>
              </div>
              {form.campaign && (
                <div className="detail-item">
                  <span className="label">Campaign:</span>
                  <span className="value">
                    {campaigns.find((c) => c._id === form.campaign)?.title ||
                      "Unknown"}
                  </span>
                </div>
              )}
            </div>

            <div className="payment-info">
              <p>
                ℹ️ <strong>Test Payment Info:</strong>
              </p>
              <p>
                This is a dummy payment gateway. Your payment has a 70% success
                rate for testing purposes.
              </p>
              <p className="test-cards">
                <strong>Test Card Number:</strong> 4111 1111 1111 1111
                <br />
                <strong>Expiry:</strong> 12/25
                <br />
                <strong>CVV:</strong> 123
              </p>
            </div>

            <div className="payment-actions">
              <button
                className="pay-btn"
                onClick={processPayment}
                disabled={paymentProcessing}
              >
                {paymentProcessing
                  ? "Processing Payment..."
                  : "Complete Payment"}
              </button>
              <button
                className="cancel-btn"
                onClick={() => setPaymentModalOpen(false)}
                disabled={paymentProcessing}
              >
                Cancel
              </button>
            </div>

            {paymentInfo && (
              <div className="payment-success">
                <p>✅ Payment Successful!</p>
                <p>Invoice: {paymentInfo.invoiceNumber}</p>
                <p>Redirecting...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Donate;
