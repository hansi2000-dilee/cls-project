# CLS Assessment - Deployment Setup Complete ✅

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Terminal 1: Start backend (port 4000)
npm run server

# Terminal 2: Start frontend (port 3000)
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Deploy to Production

### Option 1: Vercel + Render (Recommended)

**Frontend → Vercel**
**Backend → Render**

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions.

Quick summary:
1. Push to GitHub: `git push origin main`
2. Deploy backend to Render (~2 min)
3. Deploy frontend to Vercel (~2 min)
4. Update Vercel env var with Render backend URL
5. Test at Vercel URL

---

## Project Structure

```
cls-assessment/
├── frontend files (*.tsx, styles.css, etc.)
├── server/
│   ├── index.js          # Express backend
│   └── data/             # Local storage fallback
├── vercel.json           # Vercel config
├── render.yaml           # Render config
├── DEPLOYMENT.md         # Deployment guide
├── env.example           # Example env vars
├── package.json          # Dependencies & scripts
└── vite.config.ts        # Build config
```

---

## Environment Variables

**Development** (.env):
- Already configured locally

**Production** (Vercel + Render dashboards):
- `VITE_API_BASE_URL` (Vercel) → Points to Render backend
- `MONGODB_URI` (Render) → MongoDB Atlas connection
- `SMTP_*` (Render) → Gmail SMTP settings
- `LEAD_NOTIFICATION_EMAIL` (Render) → Notification emails

See `env.example` for all required variables.

---

## Features

✅ Lead capture form with validation
✅ MongoDB Atlas integration with file fallback
✅ Email notifications (multiple recipients)
✅ TypeScript for type safety
✅ Responsive design (Tailwind CSS)
✅ CORS enabled for frontend/backend communication
✅ Production-ready error handling

---

## Testing

### Local Testing
```bash
npm run lint        # Check for TypeScript errors
npm run build       # Test production build
npm run dev         # Run development servers
```

### Test Lead Submission
1. Open http://localhost:3000
2. Scroll to "Lead Form" section
3. Fill out and submit
4. Check backend logs for confirmation
5. Verify emails sent

---

## Support

For deployment issues, see [DEPLOYMENT.md](./DEPLOYMENT.md) Troubleshooting section.

---

**Ready to deploy?** Follow [DEPLOYMENT.md](./DEPLOYMENT.md) →
