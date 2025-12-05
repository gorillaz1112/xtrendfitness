# Deployment Guide

This guide will help you deploy the X-Trend Fitness website to GitHub and Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier works)
- Git installed on your machine

## Step 1: Initialize Git Repository

If you haven't already initialized a git repository:

```bash
git init
git add .
git commit -m "Initial commit: X-Trend Fitness website"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `x-trend-fitness-website` (or your preferred name)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Copy the repository URL

## Step 3: Push to GitHub

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/x-trend-fitness-website.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 4: Deploy to Vercel

### Option A: Via Vercel Dashboard (Recommended)

1. Go to [Vercel](https://vercel.com) and sign in with your GitHub account
2. Click "Add New Project"
3. Import your GitHub repository (`x-trend-fitness-website`)
4. Vercel will automatically detect Next.js and configure:
   - **Framework Preset**: Next.js
   - **Build Command**: `pnpm build`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install`
5. Click "Deploy"
6. Wait for deployment to complete (usually 1-2 minutes)

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

## Step 5: Configure Vercel Settings

After initial deployment, you can configure:

1. **Environment Variables** (if needed): Settings → Environment Variables
2. **Custom Domain**: Settings → Domains
3. **Automatic Deployments**: Enabled by default - every push to main branch triggers a new deployment

## Build Configuration

Vercel automatically detects and uses:
- **Node.js Version**: 18.x (or higher)
- **Package Manager**: pnpm (detected from pnpm-lock.yaml)
- **Build Command**: `pnpm build`
- **Output Directory**: `.next`

## Troubleshooting

### Build Fails

1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in `package.json`
3. Verify Node.js version compatibility (18+)

### TypeScript Errors

The project is configured to ignore TypeScript build errors temporarily. To enable strict type checking:

1. Fix all TypeScript errors in your codebase
2. Update `next.config.mjs`:
   ```javascript
   typescript: {
     ignoreBuildErrors: false,
   }
   ```

### Image Optimization

Images are currently set to `unoptimized: true`. For better performance on Vercel:

1. Remove `unoptimized: true` from `next.config.mjs`
2. Ensure images are in the `public` folder or use external URLs with proper domains configured

## Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- Deploy every push to the `main` branch
- Create preview deployments for pull requests
- Run build checks before deployment

## Support

For issues or questions:
- Check [Vercel Documentation](https://vercel.com/docs)
- Check [Next.js Documentation](https://nextjs.org/docs)

