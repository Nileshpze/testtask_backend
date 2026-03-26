# Backend Deployment to Vercel

## Prerequisites
1. Install Vercel CLI: `npm install -g vercel`
2. Login to Vercel: `vercel login`

## Deployment Steps

### 1. Deploy Backend
```bash
cd backend
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **backend** (or your preferred name)
- In which directory is your code located? **./**
- Want to override settings? **N**

### 2. Set Environment Variables
After deployment, set these environment variables in Vercel dashboard or via CLI:

```bash
vercel env add MONGODB_URI
vercel env add JWT_SECRET
vercel env add FRONTEND_URL
vercel env add NODE_ENV
```

**Required Environment Variables:**
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: Your JWT secret key (same as in .env)
- `FRONTEND_URL`: Your frontend URL (will be set after frontend deployment)
- `NODE_ENV`: Set to `production`

### 3. Redeploy with Environment Variables
```bash
vercel --prod
```

### 4. Note Your Backend URL
After deployment, Vercel will provide a URL like:
`https://your-backend.vercel.app`

You'll need this URL for the frontend configuration.

## Testing
Test your deployed backend:
```bash
curl https://your-backend.vercel.app/api/health
```

## Important Notes
- MongoDB Atlas is recommended for production database
- Keep your environment variables secure
- Update CORS settings with actual frontend URL after frontend deployment
