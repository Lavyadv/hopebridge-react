import React, { useState, useEffect } from "react";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDonations: 0,
    totalAmount: 0,
    completedDonations: 0,
    averageDonation: 0,
  });

  const [donations, setDonations] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchStats();
    fetchDonations();
  }, []);

  const fetchStats = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
      const response = await fetch(`${apiUrl}/api/donations/stats/overview`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
      const response = await fetch(`${apiUrl}/api/donations`);
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error("Error fetching donations:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDonations = donations.filter((donation) => {
    if (filter === "all") return true;
    return donation.paymentStatus.toLowerCase() === filter.toLowerCase();
  });

  const downloadInvoice = (donation) => {
    const invoiceContent = `
HOPEBRIDGE CHARITY DONATION INVOICE
=====================================

Invoice Number: ${donation.invoiceNumber}
Payment ID: ${donation.paymentId}
Date: ${new Date(donation.transactionDate).toLocaleDateString()}

DONOR INFORMATION:
Name: ${donation.name}
Email: ${donation.email}

DONATION DETAILS:
Amount: $${donation.amount.toFixed(2)}
Status: ${donation.paymentStatus}
Campaign: ${donation.campaign ? donation.campaign.title : "General Donation"}

Thank you for your generous donation!
    `;

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(invoiceContent)
    );
    element.setAttribute("download", `${donation.invoiceNumber}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const printInvoice = (donation) => {
    const printWindow = window.open("", "", "height=400,width=600");
    printWindow.document.write(`
      <html>
        <head>
          <title>${donation.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            h1 { color: #333; }
            .section { margin: 20px 0; }
            .label { font-weight: bold; }
            table { width: 100%; border-collapse: collapse; }
            td { padding: 8px; border-bottom: 1px solid #ddd; }
          </style>
        </head>
        <body>
          <h1>HOPEBRIDGE CHARITY DONATION INVOICE</h1>
          <div class="section">
            <p><span class="label">Invoice Number:</span> ${
              donation.invoiceNumber
            }</p>
            <p><span class="label">Payment ID:</span> ${donation.paymentId}</p>
            <p><span class="label">Date:</span> ${new Date(
              donation.transactionDate
            ).toLocaleDateString()}</p>
          </div>
          
          <div class="section">
            <h2>Donor Information</h2>
            <p><span class="label">Name:</span> ${donation.name}</p>
            <p><span class="label">Email:</span> ${donation.email}</p>
          </div>
          
          <div class="section">
            <h2>Donation Details</h2>
            <table>
              <tr>
                <td><span class="label">Amount</span></td>
                <td>$${donation.amount.toFixed(2)}</td>
              </tr>
              <tr>
                <td><span class="label">Status</span></td>
                <td>${donation.paymentStatus}</td>
              </tr>
              <tr>
                <td><span class="label">Campaign</span></td>
                <td>${
                  donation.campaign
                    ? donation.campaign.title
                    : "General Donation"
                }</td>
              </tr>
            </table>
          </div>
          
          <p style="margin-top: 40px; text-align: center; color: #666;">
            Thank you for your generous donation to HopeBridge!
          </p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Donation Dashboard</h1>

      {/* Statistics Section */}
      <div className="statistics-section">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Amount</h3>
            <p className="stat-value">${stats.totalAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Donations</h3>
            <p className="stat-value">{stats.totalDonations}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Completed Donations</h3>
            <p className="stat-value">{stats.completedDonations}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Average Donation</h3>
            <p className="stat-value">${stats.averageDonation.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <h2>Recent Donations</h2>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({donations.length})
          </button>
          <button
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed (
            {donations.filter((d) => d.paymentStatus === "Completed").length})
          </button>
          <button
            className={`filter-btn ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pending (
            {donations.filter((d) => d.paymentStatus === "Pending").length})
          </button>
          <button
            className={`filter-btn ${filter === "failed" ? "active" : ""}`}
            onClick={() => setFilter("failed")}
          >
            Failed (
            {donations.filter((d) => d.paymentStatus === "Failed").length})
          </button>
        </div>
      </div>

      {/* Donations Table */}
      <div className="donations-section">
        {loading ? (
          <div className="loading">Loading donations...</div>
        ) : filteredDonations.length === 0 ? (
          <div className="no-donations">No donations found</div>
        ) : (
          <div className="table-wrapper">
            <table className="donations-table">
              <thead>
                <tr>
                  <th>Donor Name</th>
                  <th>Email</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Invoice #</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((donation) => (
                  <tr
                    key={donation._id}
                    className={`status-${donation.paymentStatus.toLowerCase()}`}
                  >
                    <td>{donation.name}</td>
                    <td>{donation.email}</td>
                    <td>${donation.amount.toFixed(2)}</td>
                    <td>
                      <span
                        className={`status-badge ${donation.paymentStatus.toLowerCase()}`}
                      >
                        {donation.paymentStatus}
                      </span>
                    </td>
                    <td className="invoice-number">{donation.invoiceNumber}</td>
                    <td>
                      {new Date(donation.transactionDate).toLocaleDateString()}
                    </td>
                    <td className="actions-cell">
                      <button
                        className="action-btn view-btn"
                        onClick={() => setSelectedInvoice(donation)}
                        title="View Invoice"
                      >
                        👁️ View
                      </button>
                      <button
                        className="action-btn download-btn"
                        onClick={() => downloadInvoice(donation)}
                        title="Download Invoice"
                      >
                        ⬇️ Download
                      </button>
                      <button
                        className="action-btn print-btn"
                        onClick={() => printInvoice(donation)}
                        title="Print Invoice"
                      >
                        🖨️ Print
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      {selectedInvoice && (
        <div className="modal-overlay" onClick={() => setSelectedInvoice(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedInvoice(null)}
            >
              ✕
            </button>

            <div className="invoice-header">
              <h2>HOPEBRIDGE CHARITY DONATION INVOICE</h2>
              <div className="invoice-meta">
                <p>
                  <strong>Invoice #:</strong> {selectedInvoice.invoiceNumber}
                </p>
                <p>
                  <strong>Payment ID:</strong> {selectedInvoice.paymentId}
                </p>
              </div>
            </div>

            <div className="invoice-section">
              <h3>Donor Information</h3>
              <p>
                <strong>Name:</strong> {selectedInvoice.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedInvoice.email}
              </p>
            </div>

            <div className="invoice-section">
              <h3>Donation Details</h3>
              <table className="invoice-table">
                <tr>
                  <td>
                    <strong>Amount:</strong>
                  </td>
                  <td>${selectedInvoice.amount.toFixed(2)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Status:</strong>
                  </td>
                  <td>
                    <span
                      className={`status-badge ${selectedInvoice.paymentStatus.toLowerCase()}`}
                    >
                      {selectedInvoice.paymentStatus}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Campaign:</strong>
                  </td>
                  <td>
                    {selectedInvoice.campaign
                      ? selectedInvoice.campaign.title
                      : "General Donation"}
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Date:</strong>
                  </td>
                  <td>
                    {new Date(
                      selectedInvoice.transactionDate
                    ).toLocaleDateString()}
                  </td>
                </tr>
              </table>
            </div>

            <div className="invoice-footer">
              <p>Thank you for your generous donation to HopeBridge!</p>
            </div>

            <div className="modal-actions">
              <button
                className="action-btn download-btn"
                onClick={() => downloadInvoice(selectedInvoice)}
              >
                ⬇️ Download Invoice
              </button>
              <button
                className="action-btn print-btn"
                onClick={() => printInvoice(selectedInvoice)}
              >
                🖨️ Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
