# Deploy to Vercel - Step by Step Guide

This guide will walk you through deploying your Razorpay Payment Capture API to Vercel for free.

## 📋 Prerequisites

- GitHub account (free)
- Vercel account (free)
- Your Razorpay API credentials

---

## 🚀 Method 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push Your Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Razorpay API"
   ```

2. **Create a GitHub Repository:**
   - Go to [github.com](https://github.com) and sign in
   - Click the "+" icon → "New repository"
   - Name it: `razorpay-payment-capture` (or any name)
   - Choose Public or Private
   - **DO NOT** initialize with README (you already have files)
   - Click "Create repository"

3. **Push Your Code:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/razorpay-payment-capture.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` with your GitHub username.

### Step 2: Deploy on Vercel

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" (or "Log In" if you have an account)
   - **Sign up with GitHub** (recommended - easiest way)

2. **Import Your Project:**
   - After signing in, you'll see the Vercel dashboard
   - Click "Add New..." → "Project"
   - You'll see your GitHub repositories
   - Find and click on `razorpay-payment-capture` (or your repo name)
   - Click "Import"

3. **Configure Project:**
   - **Framework Preset:** Other (or Express)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** Leave empty (Vercel will auto-detect)
   - **Output Directory:** Leave empty
   - **Install Command:** `npm install` (or leave default)
   - Click "Deploy" button

4. **Add Environment Variables:**
   - While deployment is running, click "Environment Variables" section
   - Add these variables:
     
     **Variable 1:**
     - Key: `RAZORPAY_KEY_ID`
     - Value: Your Razorpay Key ID (e.g., `cnpwXtestXRdcZDA22Nf0SSw`)
     - Environment: Production, Preview, Development (select all three)
     - Click "Save"

     **Variable 2:**
     - Key: `RAZORPAY_KEY_SECRET`
     - Value: Your Razorpay Key Secret (e.g., `i768Fqf1WN9oxyLX2Unoo93j`)
     - Environment: Production, Preview, Development (select all three)
     - Click "Save"

5. **Redeploy:**
   - After adding environment variables, go to "Deployments" tab
   - Click the three dots (...) on the latest deployment
   - Click "Redeploy"
   - Wait for deployment to complete (~1-2 minutes)

6. **Get Your URL:**
   - Once deployed, you'll see a success message
   - Your app URL will be: `https://your-project-name.vercel.app`
   - Copy this URL!

---

## 🔧 Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

Or for Windows PowerShell:
```powershell
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

This will open your browser to authenticate.

### Step 3: Deploy Your Project

1. **Navigate to your project directory:**
   ```bash
   cd RazorPay_API
   ```

2. **Run deployment command:**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N** (first time)
   - Project name? (Press Enter for default, or type your name)
   - Directory? **./** (Press Enter)
   - Override settings? **N** (Press Enter)

4. **Add Environment Variables:**
   ```bash
   vercel env add RAZORPAY_KEY_ID
   # Paste your key ID, press Enter
   # Select: Production, Preview, Development (all)
   
   vercel env add RAZORPAY_KEY_SECRET
   # Paste your key secret, press Enter
   # Select: Production, Preview, Development (all)
   ```

5. **Redeploy with environment variables:**
   ```bash
   vercel --prod
   ```

---

## ✅ Testing Your Deployment

### Test 1: Health Check

```bash
curl https://your-project-name.vercel.app/health
```

Expected response:
```json
{"status":"ok","timestamp":"2024-01-01T12:00:00.000Z"}
```

### Test 2: API Info

```bash
curl https://your-project-name.vercel.app/
```

### Test 3: Capture Payment

```bash
curl -X POST https://your-project-name.vercel.app/api/capture \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "pay_RfgNPwd06ZOrfW",
    "amount": 50000,
    "currency": "INR"
  }'
```

Or using PowerShell:
```powershell
Invoke-RestMethod -Uri "https://your-project-name.vercel.app/api/capture" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"paymentId":"pay_RfgNPwd06ZOrfW","amount":50000,"currency":"INR"}'
```

---

## 🌐 Your Live API Endpoints

Once deployed, you can access:

- **API Info:** `https://your-project-name.vercel.app/`
- **Health Check:** `https://your-project-name.vercel.app/health`
- **Capture Payment:** `https://your-project-name.vercel.app/api/capture`

---

## 📝 Environment Variables Management

### Add/Update Variables via Dashboard:

1. Go to your project on Vercel dashboard
2. Click "Settings" → "Environment Variables"
3. Add, edit, or delete variables
4. **Important:** After changing variables, redeploy your project

### Add Variables via CLI:

```bash
vercel env add VARIABLE_NAME
```

### List Variables:

```bash
vercel env ls
```

---

## 🔄 Updating Your Deployment

### Automatic Updates:

- Vercel automatically deploys when you push to GitHub
- Push to `main` branch = Production deployment
- Push to other branches = Preview deployment

### Manual Updates:

1. **Via Dashboard:**
   - Go to Deployments → Click "Redeploy"

2. **Via CLI:**
   ```bash
   vercel --prod
   ```

---

## 🐛 Troubleshooting

### Issue: "Module not found" error

**Solution:**
- Make sure `package.json` includes all dependencies
- Check if `node_modules` is in `.gitignore` (it should be)

### Issue: Environment variables not working

**Solution:**
1. Go to Settings → Environment Variables
2. Verify variables are set correctly
3. Make sure they're enabled for Production/Preview/Development
4. Redeploy the project

### Issue: API returns 500 error

**Solution:**
1. Check Vercel deployment logs (click on deployment → "Logs")
2. Verify Razorpay credentials are correct
3. Check if payment ID is valid and in correct state

### Issue: Deployment fails

**Solution:**
1. Check build logs in Vercel dashboard
2. Ensure Node.js version is compatible (14+)
3. Verify `package.json` syntax is correct
4. Make sure `server.js` exports the app correctly

---

## 📊 Vercel Free Tier Limits

- ✅ **Unlimited** deployments
- ✅ **100GB** bandwidth per month
- ✅ **Serverless functions** (up to 10 seconds execution time)
- ✅ **Custom domains** (free)
- ✅ **SSL certificates** (automatic)
- ✅ **Preview deployments** for every branch/PR

---

## 🎉 Success!

Your Razorpay Payment Capture API is now live on Vercel!

**Next Steps:**
- Bookmark your deployment URL
- Test all endpoints
- Set up a custom domain (optional, in Settings → Domains)
- Monitor usage in Vercel dashboard

---

## 📞 Need Help?

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Vercel Support: [vercel.com/support](https://vercel.com/support)
- Check deployment logs in Vercel dashboard

