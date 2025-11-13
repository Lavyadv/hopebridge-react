# HopeBridge Vercel Deployment Guide

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Deploying the Backend](#deploying-the-backend)
3. [Deploying the Frontend](#deploying-the-frontend)
4. [Connecting Frontend to Backend](#connecting-frontend-to-backend)
5. [Environment Variables](#environment-variables)
6. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before deploying, ensure you have:

- ✅ GitHub account with your repository pushed
- ✅ Vercel account (sign up at https://vercel.com)
- ✅ MongoDB Atlas account with connection string
- ✅ GitHub repository with all code pushed

---

## 🚀 Deploying the Backend

### Step 1: Prepare Backend for Vercel

Your `backend/vercel.json` is already configured. It contains:

```json
{
  "version": 2,
  "builds": [{ "src": "server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "server.js" }]
}
```

### Step 2: Deploy Backend to Vercel

1. **Go to Vercel Dashboard**

   - Visit https://vercel.com/dashboard
   - Click "Add New..." → "Project"

2. **Select Your Repository**

   - Search for `hopebridge-react`
   - Click "Import"

3. **Configure Project**

   - **Project Name:** `hopebridge-backend`
   - **Framework Preset:** Node.js
   - **Root Directory:** `backend` ← **IMPORTANT!**
   - Click "Continue"

4. **Set Environment Variables**

   - Click "Environment Variables"
   - Add:
     ```
     Key: MONGODB_URI
     Value: your_mongodb_connection_string
     ```
   - Add:
     ```
     Key: PORT
     Value: 10000
     ```
   - Click "Deploy"

5. **Wait for Deployment**
   - Vercel will build and deploy automatically
   - Once complete, you'll get a URL like: `https://hopebridge-backend.vercel.app`
   - **Save this URL!** You'll need it for the frontend.

---

## 🎨 Deploying the Frontend

### Step 1: Update Environment Configuration

Update `.env.production` with your backend URL:

```bash
REACT_APP_API_URL=https://hopebridge-backend.vercel.app
REACT_APP_ENV=production
```

Replace `hopebridge-backend.vercel.app` with your actual backend URL from Step 5 above.

### Step 2: Deploy Frontend to Vercel

1. **Go to Vercel Dashboard**

   - Click "Add New..." → "Project"
   - Select your `hopebridge-react` repository
   - Click "Import"

2. **Configure Project**

   - **Project Name:** `hopebridge-frontend` (or any name)
   - **Framework Preset:** Create React App
   - **Root Directory:** `.` (root)
   - Click "Continue"

3. **Set Environment Variables**

   - Click "Environment Variables"
   - Add:
     ```
     Key: REACT_APP_API_URL
     Value: https://your-backend-url.vercel.app
     ```
   - Click "Deploy"

4. **Wait for Deployment**
   - Frontend will build and deploy
   - You'll get a URL like: `https://hopebridge-frontend.vercel.app`
   - This is your production app!

---

## 🔗 Connecting Frontend to Backend

### How API URLs Work

**Local Development:**

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:10000`
- API calls use: `http://localhost:10000/api/*`

**Production (Vercel):**

- Frontend: `https://hopebridge-frontend.vercel.app`
- Backend: `https://hopebridge-backend.vercel.app`
- API calls use: `https://hopebridge-backend.vercel.app/api/*`

### Files Already Updated with Environment Variables

The following files now use `process.env.REACT_APP_API_URL`:

1. **src/pages/Donate.js**

   ```javascript
   const res = await fetch(`${process.env.REACT_APP_API_URL}/api/donate`, ...)
   ```

2. **src/pages/Dashboard.js**

   ```javascript
   const res = await fetch(`${process.env.REACT_APP_API_URL}/api/donations`, ...)
   ```

3. **Other API files** - All use the environment variable

### Update Your API Calls

If you find any hardcoded URLs, update them:

**Before:**

```javascript
fetch("http://localhost:10000/api/donations");
```

**After:**

```javascript
const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:10000";
fetch(`${apiUrl}/api/donations`);
```

---

## 🔐 Environment Variables

### Backend Environment Variables (Set in Vercel)

```
MONGODB_URI=your_mongodb_connection_string
PORT=10000
NODE_ENV=production
```

### Frontend Environment Variables (Set in Vercel)

```
REACT_APP_API_URL=https://your-backend.vercel.app
REACT_APP_ENV=production
```

### How to Set Environment Variables in Vercel

1. Go to your Vercel Project
2. Click "Settings" → "Environment Variables"
3. Click "Add New"
4. Enter Key and Value
5. Select which environments (Production, Preview, Development)
6. Click "Save"

---

## 📊 Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│         Your Domain (Custom Domain)             │
│  (Optional: hopebridge.com via Vercel Custom)  │
└────────────────┬────────────────────────────────┘
                 │
    ┌────────────┴────────────┐
    │                         │
┌───▼────────────┐   ┌───────▼─────────┐
│   Frontend      │   │   Backend API   │
│ (React App)     │   │  (Node.js +     │
│ hopebridge-     │   │   Express)      │
│ frontend.vercel │   │ hopebridge-     │
│ .app            │   │ backend.vercel  │
│                 │   │ .app            │
└───────┬─────────┘   └────────┬────────┘
        │                      │
        │                      │
        │  API Calls (CORS)    │
        └──────────────────────┘
```

---

## 🔄 Deployment Workflow

### Step-by-Step Process

```
1. Push Code to GitHub
   ↓
2. Vercel Detects Changes
   ↓
3. Backend Builds & Deploys
   ├─ Installs dependencies
   ├─ Runs server.js
   └─ Gets Backend URL
   ↓
4. Frontend Builds & Deploys
   ├─ Installs dependencies
   ├─ Uses Backend URL from .env
   ├─ Builds optimized React app
   └─ Gets Frontend URL
   ↓
5. Your App is Live!
```

---

## 🧪 Testing Your Deployment

### Test Backend Endpoint

1. Open this URL in your browser:

   ```
   https://your-backend.vercel.app
   ```

   You should see: "Backend is running successfully!"

2. Test an API endpoint:
   ```
   https://your-backend.vercel.app/api/donations
   ```
   Should return a JSON array of donations

### Test Frontend

1. Open your frontend URL:

   ```
   https://your-frontend.vercel.app
   ```

2. Try these actions:
   - ✅ Navigate to all pages
   - ✅ Go to /volunteer and submit form
   - ✅ Go to /campaign and create campaign
   - ✅ Go to /donate and test payment
   - ✅ Go to /dashboard and view donations

---

## 🚨 Troubleshooting

### Issue: "Cannot GET /" on Backend

**Problem:** Backend shows "Cannot GET /" instead of success message

**Solution:**

1. Ensure `backend/vercel.json` exists
2. Check `server.js` has the root route `app.get("/", ...)`
3. Redeploy the backend

### Issue: Frontend Can't Connect to Backend (CORS Error)

**Problem:** Browser shows CORS error when API calls fail

**Solution:**

1. Check backend is deployed and running
2. Verify `REACT_APP_API_URL` in `.env.production` is correct
3. Check backend server.js has CORS enabled:
   ```javascript
   app.use(cors());
   ```
4. Clear browser cache and redeploy frontend

### Issue: Environmental Variables Not Working

**Problem:** API URL shows as undefined

**Solution:**

1. Verify `.env.production` file exists
2. Check environment variable is set in Vercel dashboard
3. Redeploy frontend after adding environment variables
4. Frontend must be rebuilt to pick up env vars

### Issue: MongoDB Connection Failed

**Problem:** Backend shows "MongoDB connection error"

**Solution:**

1. Check `MONGODB_URI` is correct in Vercel
2. Verify IP whitelist on MongoDB Atlas (allow 0.0.0.0/0)
3. Test connection string locally first
4. Check if MongoDB is still running

### Issue: 502 Bad Gateway

**Problem:** Backend returns 502 error

**Solution:**

1. Check backend logs in Vercel (Deployments → Logs)
2. Verify all dependencies installed
3. Check for syntax errors in server.js
4. Restart the deployment

---

## 📝 Useful Commands

### Local Testing Before Deployment

```bash
# Test backend locally
cd backend
npm install
npm start
# Should run on http://localhost:10000

# Test frontend locally
npm install
npm start
# Should run on http://localhost:3000

# Test API endpoint
curl http://localhost:10000/api/donations
```

### Vercel CLI Commands (Optional)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from command line
vercel

# Deploy specific directory
vercel deploy backend --prod

# View deployments
vercel list

# Pull environment variables
vercel env pull
```

---

## ✨ Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set in Vercel
- [ ] CORS working (no errors in console)
- [ ] MongoDB connected and data persisting
- [ ] Volunteer form working
- [ ] Campaign form working
- [ ] Donation payment gateway working
- [ ] Dashboard loading data
- [ ] Invoices downloadable/printable
- [ ] Mobile responsive on production
- [ ] All navigation links working

---

## 🎯 Next Steps

1. **Monitor Your Deployments**

   - Go to Vercel dashboard
   - Enable analytics
   - Monitor error logs

2. **Custom Domain** (Optional)

   - Add custom domain in Vercel settings
   - Point DNS to Vercel
   - Automatic SSL certificate

3. **Continuous Deployment**

   - Every push to GitHub auto-deploys
   - Preview deployments for pull requests
   - Automatic rollback on issues

4. **Scaling & Performance**
   - Monitor usage in Vercel dashboard
   - Optimize database queries
   - Implement caching if needed

---

## 🆘 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **React Deployment:** https://create-react-app.dev/deployment/
- **Node.js on Vercel:** https://vercel.com/docs/concepts/functions/serverless-functions/node-js

---

**Deployment Date:** November 13, 2025
**Status:** Ready for Production

Your HopeBridge app is ready to go live! 🚀
