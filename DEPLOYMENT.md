# Deployment Guide: Vercel (Frontend) + Render (Backend)

## Overview
- **Frontend**: Deployed to Vercel (React/Vite)
- **Backend**: Deployed to Render (Node.js/Express)
- **Database**: MongoDB Atlas (already configured)
- **Email**: Gmail SMTP (already configured)

---

## Step 1: Push to GitHub

Make sure your project is pushed to your GitHub repository:

```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

GitHub URL: https://github.com/hansi2000-dilee/cls-project.git

---

## Step 2: Deploy Backend to Render

### 2.1 Connect GitHub Repository
1. Go to https://dashboard.render.com/
2. Sign up/Log in with GitHub
3. Click "New +" → "Web Service"
4. Select your GitHub repository: `cls-project`
5. Click "Connect"

### 2.2 Configure Backend Service
- **Name**: `cls-backend` (or your preference)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm run server`
- **Instance Type**: Free (for testing) or Paid (for production)

### 2.3 Add Environment Variables
In the Render dashboard, add these under "Environment":

```
MONGODB_URI=mongodb+srv://hansidileesha206_db_user:HyzkmlWI7E5zp1HV@cluster0.tmin8u1.mongodb.net/cls-assetment?retryWrites=true&w=majority

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=hansidileesha206@gmail.com
SMTP_PASS=ryst qymo inym prgt

LEAD_NOTIFICATION_EMAIL=ceylonleadssystem@gmail.com,hansidileesha206@gmail.com

NODE_ENV=production
PORT=4000
```

### 2.4 Deploy
- Click "Create Web Service"
- Wait for deployment (2-3 minutes)
- You'll get a URL like: `https://cls-backend.onrender.com`
- Copy this URL for Step 3

✅ **Backend deployed!** Test it: `https://cls-backend.onrender.com/health`

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Connect GitHub Repository
1. Go to https://vercel.com/
2. Sign up/Log in with GitHub
3. Click "New Project"
4. Select your repository: `cls-project`
5. Click "Import"

### 3.2 Configure Build Settings
- **Framework**: Vite (should auto-detect)
- **Build Command**: `npm run build` (pre-filled)
- **Output Directory**: `dist` (pre-filled)
- **Install Command**: `npm install` (pre-filled)

### 3.3 Add Environment Variables
In Vercel dashboard, add:

```
VITE_API_BASE_URL=https://cls-backend.onrender.com
```

Replace `cls-backend.onrender.com` with your actual Render backend URL from Step 2.4

### 3.4 Deploy
- Click "Deploy"
- Wait for deployment (1-2 minutes)
- You'll get a URL like: `https://cls-project.vercel.app`

✅ **Frontend deployed!** Open it in browser.

---

## Step 4: Verify Deployment

1. **Check Frontend**: Open `https://cls-project.vercel.app`
2. **Fill out Lead Form**: Submit a test lead
3. **Check Backend Logs**: Go to Render dashboard → `cls-backend` → Logs
4. **Check Emails**: Should receive notifications at both configured email addresses

---

## Step 5: Update Frontend API URL (if needed)

If you get "Connection Refused" errors:

1. Go to Vercel Dashboard → Your Project
2. Settings → Environment Variables
3. Update `VITE_API_BASE_URL` to your Render backend URL
4. Redeploy (Vercel will auto-redeploy on push or manual trigger)

---

## Troubleshooting

### ❌ Frontend can't connect to backend
- Check `VITE_API_BASE_URL` in Vercel is correct
- Check Render backend is running (green status)
- Check CORS is enabled in `server/index.js` ✅ (already configured)

### ❌ Emails not sending
- Check SMTP credentials in Render env vars
- Check Gmail app password is valid
- Check LEAD_NOTIFICATION_EMAIL is correct

### ❌ Database connection failed
- Verify MONGODB_URI is correct
- Check MongoDB Atlas whitelist allows Render IPs (usually automatic)
- Ensure credentials are correct (user/password)

### ❌ Build fails on Vercel
- Check `npm run build` works locally
- Verify all dependencies are in `package.json`
- Check for TypeScript errors: `npm run lint`

---

## Monitoring

### Vercel
- Dashboard: https://vercel.com/dashboard
- Logs: Deployments → Select deployment → Logs

### Render
- Dashboard: https://dashboard.render.com
- Logs: Select service → Logs tab
- Check for errors: Search for "error" in logs

---

## Optional: Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS setup instructions

### Render
1. Go to Service Settings → Render DNS
2. Add custom domain
3. Follow DNS setup instructions

---

## Production Checklist

- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set in both platforms
- [ ] CORS configured
- [ ] MongoDB Atlas whitelist Render IP
- [ ] Gmail app password valid
- [ ] Test lead submission works end-to-end
- [ ] Emails received at all addresses
- [ ] Frontend loads without errors
- [ ] No TypeScript errors on build

---

## File Changes for Deployment

New files created:
- `vercel.json` - Vercel build configuration
- `render.yaml` - Render service configuration
- `env.example` - Example environment variables

No code changes needed. The existing code is production-ready!
