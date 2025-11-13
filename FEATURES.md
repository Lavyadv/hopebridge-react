# HopeBridge - Features Documentation

This document outlines all the new features added to the HopeBridge platform.

## 🆕 New Features

### 1. **Volunteer Registration Form** (`/volunteer`)

A comprehensive form for individuals to register as volunteers.

**Features:**

- Full name, email, phone, and address registration
- Skills input (comma-separated)
- Availability options (Full-time, Part-time, Weekends)
- Experience section
- Form validation and success notifications
- Data saved to MongoDB

**API Endpoint:** `POST /api/volunteers`

---

### 2. **Campaign Creation Form** (`/campaign`)

Allows organizations to start fundraising campaigns.

**Features:**

- Campaign title and detailed description
- Category selection (Education, Healthcare, Emergency Relief, etc.)
- Fundraising goal amount
- Organizer name
- Start and end dates
- Optional campaign image URL
- Form validation ensuring end date > start date
- Real-time campaign storage in MongoDB

**API Endpoint:** `POST /api/campaigns`

---

### 3. **Donation Dashboard** (`/dashboard`)

A comprehensive dashboard to track donations and view invoices.

**Features:**

- **Statistics Cards:**

  - Total donation amount (sum of all completed donations)
  - Total number of donations
  - Number of completed donations
  - Average donation amount

- **Donation Filters:**

  - View all donations
  - Filter by status (Completed, Pending, Failed)
  - Real-time donation count display

- **Donation Table:**

  - Donor name, email, amount, status
  - Invoice number for reference
  - Transaction date
  - Action buttons for each donation

- **Invoice Management:**
  - View invoice details in a modal
  - Download invoice as text file
  - Print invoice directly
  - Invoice includes: Invoice number, Payment ID, donor info, amount, status

**API Endpoints:**

- `GET /api/donations` - Get all donations
- `GET /api/donations/:paymentId` - Get specific donation
- `GET /api/donations/stats/overview` - Get statistics

---

### 4. **Dummy Payment Gateway** (Integrated in Donate Page)

A testing payment gateway with 70% success rate for development.

**Features:**

- Modal-based payment interface
- Display of all donation details before payment
- Test card information provided
- 70% success rate for realistic testing (30% failure rate)
- Automatic invoice generation on successful payment
- Automatic campaign amount update when donation is completed

**Payment Flow:**

1. User fills donation form with name, email, amount, and campaign
2. Clicks "Proceed to Payment"
3. Payment modal opens with details
4. User clicks "Complete Payment"
5. Backend randomly decides success/failure (70/30 ratio)
6. Successful payments generate invoice and redirect to thank you page

**Test Credentials:**

```
Card Number: 4111 1111 1111 1111
Expiry: 12/25
CVV: 123
```

---

## 📊 Backend Models

### Donation Model

```javascript
{
  name: String,
  email: String,
  amount: Number,
  campaign: ObjectId (ref: Campaign),
  paymentId: String (unique),
  paymentStatus: "Pending" | "Completed" | "Failed",
  invoiceNumber: String (unique),
  transactionDate: Date,
  createdAt: Date
}
```

### Volunteer Model

```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  address: String,
  skills: [String],
  availability: "Full-time" | "Part-time" | "Weekends",
  experience: String,
  createdAt: Date
}
```

### Campaign Model

```javascript
{
  title: String,
  description: String,
  category: String,
  goal: Number,
  collected: Number (default: 0),
  startDate: Date,
  endDate: Date,
  image: String,
  status: "Active" | "Completed" | "Paused",
  organizer: String,
  createdAt: Date
}
```

---

## 🔌 API Endpoints

### Donations

- `POST /api/donate` - Create a donation (with payment processing)
- `GET /api/donations` - Get all donations
- `GET /api/donations/:paymentId` - Get donation by payment ID
- `GET /api/donations/stats/overview` - Get donation statistics

### Volunteers

- `POST /api/volunteers` - Register a volunteer
- `GET /api/volunteers` - Get all volunteers

### Campaigns

- `POST /api/campaigns` - Create a campaign
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign by ID
- `PUT /api/campaigns/:id` - Update campaign

---

## 🎨 UI Components & Pages

### Updated Pages

1. **App.js** - Added routes for new pages
2. **Navbar.js** - Added links to Volunteer, Campaign, and Dashboard pages
3. **Donate.js** - Enhanced with payment gateway modal and campaign selection

### New Page Components

1. **VolunteerForm.js** - Volunteer registration page
2. **CampaignForm.js** - Campaign creation page
3. **Dashboard.js** - Donation management and analytics dashboard

### Styling

- **VolunteerForm.css** - Purple gradient design
- **CampaignForm.css** - Pink gradient design
- **Dashboard.css** - Blue gradient with data visualization
- **Donate.css** - Enhanced donation form with payment modal

---

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed
- MongoDB connection (configure in `.env`)
- Backend running on `http://localhost:10000`
- Frontend running on `http://localhost:3000`

### Installation

1. **Install Dependencies**

```bash
npm install
cd backend && npm install
```

2. **Set Environment Variables**
   Create `.env` file in the backend directory:

```
MONGODB_URI=your_mongodb_connection_string
PORT=10000
```

3. **Start Backend**

```bash
cd backend
npm start
```

4. **Start Frontend** (in a new terminal)

```bash
npm start
```

---

## 📱 Navigation

Add these links to your navigation:

- `/volunteer` - Volunteer Registration Form
- `/campaign` - Campaign Creation Form
- `/dashboard` - Donation Dashboard
- `/donate` - Enhanced Donation Page

---

## 🧪 Testing the Payment Gateway

1. Go to `/donate`
2. Fill in donor details (name, email)
3. Enter an amount
4. Optionally select a campaign
5. Click "Proceed to Payment"
6. In the payment modal, click "Complete Payment"
7. The system will randomly determine success/failure (70% success)
8. On success, you'll be redirected to the thank you page

Check the Dashboard (`/dashboard`) to view all donations and access invoices.

---

## 📋 Features Summary

| Feature                | Status      | Location     |
| ---------------------- | ----------- | ------------ |
| Volunteer Registration | ✅ Complete | `/volunteer` |
| Campaign Creation      | ✅ Complete | `/campaign`  |
| Donation Dashboard     | ✅ Complete | `/dashboard` |
| Dummy Payment Gateway  | ✅ Complete | `/donate`    |
| Invoice Generation     | ✅ Complete | Dashboard    |
| Statistics & Analytics | ✅ Complete | Dashboard    |
| Responsive Design      | ✅ Complete | All pages    |

---

## 🔐 Notes

- This payment gateway is for testing only and doesn't process real payments
- All donations are stored in MongoDB with proper timestamps
- Invoice numbers are automatically generated and unique
- Payment IDs are unique identifiers for each transaction
- Campaigns automatically update their collected amount on successful donations

---

## 🤝 Support

For issues or questions, please check:

1. Backend logs in terminal
2. Browser console for frontend errors
3. MongoDB connection status
4. API endpoint responses in Network tab (DevTools)

---

**Last Updated:** November 12, 2025
**Version:** 1.0.0
