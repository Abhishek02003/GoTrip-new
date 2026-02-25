# 🧳 GoTrip — AI-Powered Travel Planner

GoTrip is a full-stack travel planning application that uses **Google Gemini AI** to generate personalized travel itineraries. Built with **React + Vite** for the frontend and **Express.js** for the backend.

---

## 🏗 Project Structure

```
demo/
├── backend/               ← Express server (deployed as Vercel Serverless Functions)
│   ├── models/            ← Mongoose schemas
│   ├── routes/            ← API routes (AI itinerary generation)
│   ├── server.js          ← Main server entry point
│   ├── package.json       ← Backend-only dependencies
│   └── vercel.json        ← Backend Vercel config
├── src/                   ← React frontend
│   ├── components/        ← UI components
│   ├── context/           ← Auth context
│   ├── pages/             ← Page components
│   └── ...
├── package.json           ← Frontend-only dependencies
├── vercel.json            ← Frontend Vercel config (SPA fallback)
├── .env.example           ← Environment variable template
└── vite.config.js         ← Vite configuration
```

---

## 🔧 What Was Optimized for Vercel

| Change | Why |
|---|---|
| `bcrypt` → `bcryptjs` | Native C++ bindings don't work in serverless. `bcryptjs` is pure JS and API-compatible |
| MongoDB connection caching | Serverless functions cold-start on each request; caching avoids reconnecting every time |
| Cookie settings (`secure: true`, `sameSite: "none"`) | Required for cross-origin cookies between separate frontend/backend Vercel domains |
| Conditional `app.listen()` | Vercel manages the server lifecycle; `listen()` only runs in local development |
| `export default app` | Vercel's `@vercel/node` builder requires the Express app to be exported |
| Separated `package.json` files | Frontend and backend have independent dependencies — faster installs, no conflicts |
| Root `vercel.json` with SPA rewrite | Ensures client-side routing works (e.g., direct navigation to `/about`) |
| `CORS` origin set via `FRONTEND_URL` | Allows the backend to accept requests from the deployed frontend domain |

---

## 🚀 Deployment Guide (Step-by-Step)

### Prerequisites
- A [Vercel account](https://vercel.com/signup)
- Your code pushed to a **GitHub repository**
- A [MongoDB Atlas](https://www.mongodb.com/atlas) database (you already have one)
- A [Gemini API key](https://makersuite.google.com/app/apikey)

---

### Step 1: Push to GitHub

Make sure all your code is committed and pushed:
```bash
git add .
git commit -m "Optimize for Vercel deployment"
git push origin main
```

---

### Step 2: Deploy the Backend

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. **Set the Root Directory** to `backend`
4. Vercel will auto-detect it as a Node.js project
5. **Add these Environment Variables** in the Vercel dashboard:

| Variable | Value |
|---|---|
| `MONGODB_URI` | `mongodb+srv://...` (your MongoDB connection string) |
| `JWT_SECRET` | Your JWT secret |
| `GEMINI_API_KEY` | Your Gemini API key |
| `FRONTEND_URL` | *(leave blank for now — you'll set it after deploying the frontend)* |
| `NODE_ENV` | `production` |

6. Click **Deploy**
7. Note down the **backend URL** (e.g., `https://gotrip-backend.vercel.app`)

---

### Step 3: Deploy the Frontend

1. Go to [vercel.com/new](https://vercel.com/new) again
2. Import the **same GitHub repo**
3. **Set the Root Directory** to `.` (root — leave empty)
4. **Framework Preset**: Vite (should auto-detect)
5. **Add this Environment Variable**:

| Variable | Value |
|---|---|
| `VITE_BACKEND_URL` | `https://gotrip-backend.vercel.app` *(your backend URL from Step 2)* |

6. Click **Deploy**
7. Note down the **frontend URL** (e.g., `https://gotrip.vercel.app`)

---

### Step 4: Connect Frontend URL to Backend

1. Go back to your **backend project** on Vercel
2. Go to **Settings → Environment Variables**
3. Set `FRONTEND_URL` to your frontend URL (e.g., `https://gotrip.vercel.app`)
4. **Redeploy** the backend (Deployments → click ⋯ → Redeploy)

---

### Step 5: Update MongoDB Atlas Network Access

Make sure your MongoDB Atlas cluster allows connections from Vercel's IPs:
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Network Access**
3. Click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`)
4. Click **Confirm**

---

## 🖥 Local Development

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Start backend (from project root — .env is in root)
cd backend
node server.js

# Start frontend (in a separate terminal, from project root)
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:3000`.

---

## 🔐 Environment Variables

See [`.env.example`](.env.example) for the complete list. **Never commit your `.env` file.**

| Variable | Used By | Description |
|---|---|---|
| `PORT` | Backend | Local dev server port |
| `MONGODB_URI` | Backend | MongoDB Atlas connection string |
| `JWT_SECRET` | Backend | Secret for signing JWT tokens |
| `GEMINI_API_KEY` | Backend | Google Gemini AI API key |
| `FRONTEND_URL` | Backend | Frontend origin for CORS |
| `NODE_ENV` | Backend | Set to `production` on Vercel |
| `VITE_BACKEND_URL` | Frontend | Backend API base URL |

---

## ⚠️ Troubleshooting

| Issue | Solution |
|---|---|
| CORS errors in browser console | Make sure `FRONTEND_URL` on the backend matches your exact frontend URL (no trailing slash) |
| Cookies not being set | Ensure backend has `NODE_ENV=production` and both `secure` + `sameSite` are correct |
| MongoDB connection timeout | Allow `0.0.0.0/0` in MongoDB Atlas Network Access |
| 404 on direct page navigation | The root `vercel.json` SPA rewrite should handle this. If not, redeploy |
| Signup/Login failing | Check the backend logs in Vercel dashboard (Deployments → Function Logs) |
