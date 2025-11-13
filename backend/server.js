const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 10000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Models
const Donation = require("./models/Donation");
const Volunteer = require("./models/Volunteer");
const Campaign = require("./models/Campaign");

// Helper function to generate invoice number
const generateInvoiceNumber = () => {
  return (
    "INV-" +
    Date.now() +
    "-" +
    Math.random().toString(36).substr(2, 9).toUpperCase()
  );
};

// Helper function to generate payment ID
const generatePaymentId = () => {
  return (
    "PAY-" +
    Date.now() +
    "-" +
    Math.random().toString(36).substr(2, 9).toUpperCase()
  );
};

// ==================== DONATION ROUTES ====================

// Create a donation (includes dummy payment gateway)
app.post("/api/donate", async (req, res) => {
  try {
    const { name, email, amount, campaign } = req.body;

    // Validate input
    if (!name || !email || !amount) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Generate payment ID and invoice number
    const paymentId = generatePaymentId();
    const invoiceNumber = generateInvoiceNumber();

    // Dummy payment gateway logic (70% success rate for testing)
    const isPaymentSuccessful = Math.random() > 0.3;

    const donation = new Donation({
      name,
      email,
      amount,
      campaign: campaign || null,
      paymentId,
      invoiceNumber,
      paymentStatus: isPaymentSuccessful ? "Completed" : "Failed",
      transactionDate: new Date(),
    });

    await donation.save();

    if (isPaymentSuccessful && campaign) {
      // Update campaign collected amount
      await Campaign.findByIdAndUpdate(campaign, {
        $inc: { collected: amount },
      });
    }

    res.status(201).json({
      message: isPaymentSuccessful
        ? "Donation successful!"
        : "Payment failed. Please try again.",
      paymentStatus: isPaymentSuccessful ? "Completed" : "Failed",
      paymentId,
      invoiceNumber,
      donation,
    });
  } catch (error) {
    console.error("Donation error:", error);
    res.status(400).json({ error: "Failed to save donation." });
  }
});

// Get all donations
app.get("/api/donations", async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("campaign")
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch donations" });
  }
});

// Get donation by payment ID (for invoice)
app.get("/api/donations/:paymentId", async (req, res) => {
  try {
    const donation = await Donation.findOne({
      paymentId: req.params.paymentId,
    }).populate("campaign");
    if (!donation) {
      return res.status(404).json({ error: "Donation not found" });
    }
    res.json(donation);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch donation" });
  }
});

// Get donation statistics
app.get("/api/donations/stats/overview", async (req, res) => {
  try {
    const totalDonations = await Donation.countDocuments();
    const totalAmount = await Donation.aggregate([
      { $match: { paymentStatus: "Completed" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const completedDonations = await Donation.countDocuments({
      paymentStatus: "Completed",
    });

    res.json({
      totalDonations,
      totalAmount: totalAmount[0]?.total || 0,
      completedDonations,
      averageDonation: totalAmount[0]?.total
        ? Math.round(totalAmount[0].total / completedDonations)
        : 0,
    });
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch statistics" });
  }
});

// ==================== VOLUNTEER ROUTES ====================

// Create a volunteer
app.post("/api/volunteers", async (req, res) => {
  try {
    const { name, email, phone, address, skills, availability, experience } =
      req.body;

    const volunteer = new Volunteer({
      name,
      email,
      phone,
      address,
      skills: skills || [],
      availability,
      experience,
    });

    await volunteer.save();
    res
      .status(201)
      .json({ message: "Volunteer registered successfully!", volunteer });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Email already registered" });
    }
    res.status(400).json({ error: "Failed to register volunteer." });
  }
});

// Get all volunteers
app.get("/api/volunteers", async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch volunteers" });
  }
});

// ==================== CAMPAIGN ROUTES ====================

// Create a campaign
app.post("/api/campaigns", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      goal,
      startDate,
      endDate,
      organizer,
      image,
    } = req.body;

    const campaign = new Campaign({
      title,
      description,
      category,
      goal,
      startDate,
      endDate,
      organizer,
      image,
    });

    await campaign.save();
    res
      .status(201)
      .json({ message: "Campaign created successfully!", campaign });
  } catch (error) {
    res.status(400).json({ error: "Failed to create campaign." });
  }
});

// Get all campaigns
app.get("/api/campaigns", async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.json(campaigns);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch campaigns" });
  }
});

// Get single campaign
app.get("/api/campaigns/:id", async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }
    res.json(campaign);
  } catch (error) {
    res.status(400).json({ error: "Failed to fetch campaign" });
  }
});

// Update campaign
app.put("/api/campaigns/:id", async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!campaign) {
      return res.status(404).json({ error: "Campaign not found" });
    }
    res.json({ message: "Campaign updated successfully!", campaign });
  } catch (error) {
    res.status(400).json({ error: "Failed to update campaign" });
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
