# Deployment Guide

## Suggested providers
- Frontend: Vercel or Netlify (connect repo, set REACT_APP_API_URL)
- Backend: Render / Railway / Heroku (set env vars: MONGODB_URI, JWT_SECRET, CLIENT_URL)

### Example: Deploy backend to Render
1. Create a new Web Service on Render, link GitHub repo.
2. Build Command: `npm install && npm run build` (or leave blank for Node)
3. Start Command: `npm run start`
4. Add environment variables in Render dashboard.

### Example: Deploy frontend to Vercel
1. Import project, set root to `/frontend`.
2. Build command: `npm run build`
3. Set environment variable `REACT_APP_API_URL` to your backend URL.
