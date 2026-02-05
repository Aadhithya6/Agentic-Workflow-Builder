# Deployment Guide

This guide describes how to deploy the **Agentic Workflow Builder** to [Render](https://render.com).

## 1. Backend Deployment (Render Web Service)

1.  **Create a New Web Service**: Select your GitHub repository.
2.  **Root Directory**: `backend`
3.  **Build Command**: `npm install`
4.  **Start Command**: `npm start`
5.  **Environment Variables**:
    *   `PORT`: `5000` (or leave default, Render provides one)
    *   `MONGODB_URI`: Your MongoDB Atlas connection string.
    *   `UNBOUND_API_KEY`: Your API key from Unbound.
    *   `NODE_ENV`: `production`

## 2. Frontend Deployment (Render Static Site)

1.  **Create a New Static Site**: Select your GitHub repository.
2.  **Root Directory**: `frontend`
3.  **Build Command**: `npm run build`
4.  **Publish Directory**: `dist`
5.  **Environment Variables**:
    *   `VITE_API_URL`: The URL of your deployed Backend Web Service (e.g., `https://agentic-backend.onrender.com`).

## 3. Post-Deployment Verification

*   Visit the Frontend URL.
*   Try creating a workflow to ensure it can reach the backend.
*   Check the Render logs if any issues arise.
