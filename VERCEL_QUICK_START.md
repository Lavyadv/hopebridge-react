# 🚀 Vercel Deployment Quick Start

## Your Setup

- **Frontend:** React app (npm start)
- **Backend:** Node.js/Express (node server.js)
- **Deployment:** Vercel (handles both automatically)

---

## 📋 Step-by-Step Deployment

### ✅ What's Ready

Your project is already configured for Vercel:

- ✅ `backend/vercel.json` - Backend configuration
- ✅ `.env.local` - Development environment
- ✅ `.env.production` - Production environment
- ✅ All API calls use `process.env.REACT_APP_API_URL`

---

## 🎯 Deployment Process (5 minutes)

### 1️⃣ Push Code to GitHub

```bash
git add .
git commit -m "Add Vercel deployment config"
git push origin main
```

### 2️⃣ Deploy Backend

**Login to Vercel:** https://vercel.com

1. Click "Add New..." → "Project"
2. Select your `hopebridge-react` repository
3. **Click "Configure"** and set **Root Directory** to `backend`
4. Click "Environment Variables"
5. Add:
   ```
   MONGODB_URI = [your MongoDB connection string]
   PORT = 10000
   ```
6. Click "Deploy"
7. **Save the URL** (e.g., `https://hopebridge-backend.vercel.app`)

### 3️⃣ Deploy Frontend

1. Click "Add New..." → "Project"
2. Select your repository again
3. **Root Directory:** `.` (root)
4. Click "Environment Variables"
5. Add:
   ```
   REACT_APP_API_URL = https://hopebridge-backend.vercel.app
   ```
   _(Replace with your actual backend URL from Step 2)_
6. Click "Deploy"
7. Done! You'll get a frontend URL

---

## 🔗 URLs After Deployment

```
Frontend:  https://your-frontend.vercel.app
Backend:   https://your-backend.vercel.app
```

Test:

- Open frontend URL in browser
- Try all features (volunteer, campaign, donate, dashboard)
- Check if payment gateway works

---

## 📱 Testing on Production

1. **Volunteer Form** (`/volunteer`)

   - Submit a volunteer registration
   - Check backend database

2. **Campaign Form** (`/campaign`)

   - Create a test campaign
   - Verify it appears in donations dropdown

3. **Donation Page** (`/donate`)

   - Select a campaign
   - Complete payment (70% success rate)
   - Check dashboard for invoice

4. **Dashboard** (`/dashboard`)
   - View all donations
   - Download/print invoices
   - Check statistics

---

## ⚙️ If Something Doesn't Work

### Backend Shows "Cannot GET /"

- Check `backend/vercel.json` exists
- Redeploy backend

### Frontend Can't Connect (CORS Error)

- Verify backend URL in `.env.production`
- Check backend is running
- Redeploy frontend

### MongoDB Connection Failed

- Check `MONGODB_URI` in Vercel
- Allow 0.0.0.0/0 in MongoDB Atlas IP whitelist

### 502 Error

- Check Vercel logs (Deployments → Logs)
- Look for errors in code

---

## 🔐 Environment Variables Checklist

### Backend (Vercel Settings)

- [ ] `MONGODB_URI` - Your MongoDB connection string
- [ ] `PORT` - Set to 10000

### Frontend (Vercel Settings)

- [ ] `REACT_APP_API_URL` - Your backend Vercel URL

---

## 📊 After Deployment

### Auto-Updates

- Every push to GitHub automatically deploys
- Preview deployments for pull requests
- Rollback available if needed

### Monitor & Debug

1. Go to Vercel Dashboard
2. Select your project
3. View logs, analytics, deployments

---

## 🎉 You're Live!

Share your URLs:

- **Frontend:** https://your-frontend.vercel.app
- **Backend API:** https://your-backend.vercel.app/api/donations

---

## 📖 Full Documentation

See `DEPLOYMENT.md` for detailed troubleshooting and advanced setup.

**Questions?** Check the Vercel docs: https://vercel.com/docs
