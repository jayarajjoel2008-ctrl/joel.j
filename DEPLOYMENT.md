# Vercel Deployment Guide

## Project Structure for Vercel

Your project is now configured for Vercel deployment with:
- **Frontend**: React app deployed on Vercel
- **Backend**: API served as serverless functions

## Prerequisites

1. **GitHub Account** - For version control
2. **Vercel Account** - Free at https://vercel.com
3. **MongoDB Atlas Account** - Free database at https://mongodb.com/cloud/atlas

## Step-by-Step Deployment

### Step 1: Set Up MongoDB Atlas

```bash
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Sign up (free tier available)
# 3. Create a Project
# 4. Create a Database Cluster (M0 Free tier)
# 5. Create a Database User with username and password
# 6. Get Connection String:
#    - Click "Connect" → "Drivers" → "Node.js"
#    - Copy the connection string: mongodb+srv://user:password@cluster.mongodb.net/quizmaker
# 7. Save this URI - you'll need it for Vercel
```

### Step 2: Initialize Git & Push to GitHub

```powershell
# Initialize git repo
git init

# Create .env file (do not commit!)
# Fill with your MongoDB URI
$env:MONGODB_URI = "mongodb+srv://user:password@cluster.mongodb.net/quizmaker"
$env:JWT_SECRET = "your-super-secret-key-generate-random"

# Add and commit
git add .
git commit -m "Initial commit - Ready for Vercel deployment"

# Create repo on GitHub, then:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/quiz-maker.git
git push -u origin main
```

### Step 3: Deploy Frontend to Vercel

```
1. Go to https://vercel.com/new
2. Click "Continue with GitHub"
3. Authorize Vercel
4. Select your "quiz-maker" repository
5. In "Configure Project":
   - Framework Preset: Vite
   - Root Directory: ./frontend
   - Build Command: npm run build
   - Output Directory: dist
6. Click "Environment Variables" and add:
   - Name: VITE_API_URL
   - Value: https://your-backend-domain.com (we'll get this in next step)
7. Click "Deploy"
8. Wait 2-3 minutes for deployment to complete
9. You'll get a URL like: https://quiz-maker-abc123.vercel.app
```

### Step 4: Deploy Backend to Vercel (Same Project)

```
1. In your Vercel project dashboard
2. Go to Settings → Deployment
3. Redeploy with the same configuration (Vercel auto-detects the serverless functions)
4. Your backend will be available at: https://quiz-maker-abc123.vercel.app/api
```

Or deploy backend separately:

```
1. Go to https://vercel.com/new
2. Select same repository
3. In "Configure Project":
   - Root Directory: ./ (root)
   - Framework: Other
   - Build Command: npm install
   - Start Command: npm start
4. Add Environment Variables:
   - MONGODB_URI: your_connection_string
   - JWT_SECRET: your_secret_key
   - FRONTEND_URL: https://your-frontend-url.vercel.app
5. Deploy
```

### Step 5: Update Frontend API URL

After backend deployment, update your frontend:

```powershell
# In frontend/.env (production)
VITE_API_URL=https://your-backend-url.vercel.app
```

Then redeploy frontend to Vercel.

---

## Environment Variables Setup

### For Vercel Dashboard:

**Frontend Environment Variables:**
```
VITE_API_URL = https://your-backend-domain.com
```

**Backend Environment Variables:**
```
MONGODB_URI = mongodb+srv://user:password@cluster.mongodb.net/quizmaker
JWT_SECRET = your-super-secret-random-key
FRONTEND_URL = https://your-frontend-domain.vercel.app
NODE_ENV = production
```

### Local Development:

Create `.env` file:
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/quizmaker
JWT_SECRET=your-secret-key
NODE_ENV=development
```

Create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

---

## Testing Locally Before Deploying

```powershell
# Terminal 1: Start Backend
npm install
npm start

# Terminal 2: Start Frontend
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to test

---

## Common Issues & Solutions

### "API endpoint not found"
- Check VITE_API_URL in frontend environment
- Verify CORS settings in backend

### "MongoDB connection error"
- Verify MONGODB_URI is correct
- Check MongoDB Atlas allows your IP
- Ensure database user password is correct

### "Cannot POST /api/auth/login"
- Check backend is deployed and running
- Verify routes are accessible at /api/auth and /api/quizzes

---

## Useful Commands

```powershell
# Build frontend
cd frontend && npm run build

# Test production build locally
npm install -g serve
serve -s frontend/dist -l 5173

# Check environment variables
vercel env list

# Redeploy
vercel deploy --prod

# View logs
vercel logs
```

---

## Next Steps

1. Test thoroughly in production
2. Set up monitoring/logging
3. Configure custom domain (optional)
4. Set up automatic deployments on git push
5. Monitor MongoDB usage and optimize queries

