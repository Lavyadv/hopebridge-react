import React, { useState } from "react";
import "../styles/CampaignForm.css";

const CampaignForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Education",
    goal: "",
    organizer: "",
    startDate: "",
    endDate: "",
    image: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Validate dates
      const startDate = new Date(formData.startDate);
      const endDate = new Date(formData.endDate);

      if (endDate <= startDate) {
        setMessage("❌ End date must be after start date");
        setLoading(false);
        return;
      }

      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
      const response = await fetch(`${apiUrl}/api/campaigns`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          goal: parseFloat(formData.goal),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Campaign created successfully!");
        setFormData({
          title: "",
          description: "",
          category: "Education",
          goal: "",
          organizer: "",
          startDate: "",
          endDate: "",
          image: "",
        });
      } else {
        setMessage(`❌ ${data.error || "Campaign creation failed"}`);
      }
    } catch (error) {
      setMessage("❌ An error occurred. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="campaign-container">
      <div className="campaign-form-wrapper">
        <h1>Start a Campaign</h1>
        <p className="subtitle">
          Help others by creating a fundraising campaign
        </p>

        <form onSubmit={handleSubmit} className="campaign-form">
          <div className="form-group">
            <label htmlFor="title">Campaign Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter campaign title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Campaign Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe your campaign and its impact"
              rows="5"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Emergency Relief">Emergency Relief</option>
                <option value="Poverty Alleviation">Poverty Alleviation</option>
                <option value="Environment">Environment</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="goal">Fundraising Goal ($) *</label>
              <input
                type="number"
                id="goal"
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                required
                placeholder="Enter goal amount"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="organizer">Organizer Name *</label>
            <input
              type="text"
              id="organizer"
              name="organizer"
              value={formData.organizer}
              onChange={handleChange}
              required
              placeholder="Enter organizer name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate">Start Date *</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date *</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="image">Campaign Image URL</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Creating Campaign..." : "Create Campaign"}
          </button>
        </form>

        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
};

export default CampaignForm;
