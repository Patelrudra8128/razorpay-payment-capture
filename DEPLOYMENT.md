# Free Deployment Guide

This project can be deployed for free on multiple platforms. Choose the one that best fits your needs.

## 🌟 Recommended Platforms

### 1. **Render** (Easiest - Recommended)
**Free Tier:** 750 hours/month, sleeps after 15 minutes of inactivity

#### Steps:
1. **Create Account:**
   - Go to [https://render.com](https://render.com)
   - Sign up with GitHub (recommended) or email

2. **Connect Repository:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository or provide Git URL
   - Render will auto-detect the Node.js app

3. **Configure:**
   - **Name:** razorpay-payment-capture (or your choice)
   - **Region:** Choose closest to you
   - **Branch:** main (or master)
   - **Root Directory:** (leave empty if root)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

4. **Add Environment Variables:**
   - Click "Environment" tab
   - Add:
     - `RAZORPAY_KEY_ID` = your_key_id
     - `RAZORPAY_KEY_SECRET` = your_key_secret
     - `PORT` = 3000 (optional, Render sets this automatically)

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for build to complete (~2-5 minutes)
   - Your app will be live at: `https://your-app-name.onrender.com`

6. **Test:**
   ```bash
   curl -X POST https://your-app-name.onrender.com/api/capture \
     -H "Content-Type: application/json" \
     -d '{"paymentId":"pay_RfgNPwd06ZOrfW","amount":50000,"currency":"INR"}'
   ```

---

### 2. **Railway**
**Free Tier:** $5 credit/month, 500 hours runtime

#### Steps:
1. **Create Account:**
   - Go to [https://railway.app](https://railway.app)
   - Sign up with GitHub

2. **New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Environment Variables:**
   - Go to "Variables" tab
   - Add:
     - `RAZORPAY_KEY_ID` = your_key_id
     - `RAZORPAY_KEY_SECRET` = your_key_secret

4. **Deploy:**
   - Railway auto-detects Node.js
   - Builds and deploys automatically
   - Get your URL from the "Settings" → "Domains" section

---

### 3. **Vercel** (Serverless)
**Free Tier:** Unlimited requests, serverless functions

#### Steps:
1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   - Follow prompts
   - Add environment variables when prompted:
     - `RAZORPAY_KEY_ID`
     - `RAZORPAY_KEY_SECRET`

4. **Or Deploy via Dashboard:**
   - Go to [https://vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
   - Install Command: `npm install`
   - Add environment variables in Settings

5. **Test:**
   - Your app will be live at: `https://your-app.vercel.app`

---

### 4. **Fly.io**
**Free Tier:** 3 shared-cpu VMs, 3GB persistent volumes

#### Steps:
1. **Install Fly CLI:**
   ```bash
   # Windows (PowerShell)
   powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
   ```

2. **Login:**
   ```bash
   fly auth login
   ```

3. **Launch App:**
   ```bash
   fly launch
   ```
   - Follow prompts
   - Don't deploy yet when asked

4. **Set Secrets:**
   ```bash
   fly secrets set RAZORPAY_KEY_ID=your_key_id
   fly secrets set RAZORPAY_KEY_SECRET=your_key_secret
   ```

5. **Deploy:**
   ```bash
   fly deploy
   ```

---

### 5. **Replit**
**Free Tier:** Always-on option available

#### Steps:
1. Go to [https://replit.com](https://replit.com)
2. Click "Create Repl"
3. Import from GitHub or create new
4. Language: Node.js
5. Paste your code
6. Add secrets (environment variables):
   - Open Secrets panel (lock icon)
   - Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
7. Click "Run"
8. Enable "Always On" in settings (may require Replit Hacker plan)

---

## 📝 Environment Variables Required

All platforms need these environment variables:

- `RAZORPAY_KEY_ID` - Your Razorpay API key ID
- `RAZORPAY_KEY_SECRET` - Your Razorpay API key secret
- `PORT` - Server port (usually auto-set by platform)

---

## 🧪 Testing Your Deployed API

Once deployed, test with:

```bash
# Replace YOUR_URL with your deployment URL
curl -X POST https://YOUR_URL/api/capture \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "pay_RfgNPwd06ZOrfW",
    "amount": 50000,
    "currency": "INR"
  }'
```

Or using a tool like Postman:
- Method: POST
- URL: `https://YOUR_URL/api/capture`
- Headers: `Content-Type: application/json`
- Body (JSON):
  ```json
  {
    "paymentId": "pay_RfgNPwd06ZOrfW",
    "amount": 50000,
    "currency": "INR"
  }
  ```

---

## 🔍 Health Check

Check if your API is running:
```bash
curl https://YOUR_URL/health
```

---

## 💡 Recommendation

**For beginners:** Use **Render** - it's the simplest with auto-detection
**For serverless:** Use **Vercel** - best for API endpoints
**For more control:** Use **Railway** - more features, $5 free credit

---

## 🐛 Troubleshooting

### Build fails:
- Make sure `package.json` has all dependencies
- Check Node.js version (should be 14+)

### Environment variables not working:
- Verify variable names match exactly (case-sensitive)
- Redeploy after adding variables

### API returns 500 error:
- Check server logs in platform dashboard
- Verify Razorpay credentials are correct
- Make sure payment ID exists and is in correct state

---

## 📚 API Documentation

### POST `/api/capture`
Capture a Razorpay payment.

**Request Body:**
```json
{
  "paymentId": "pay_xxxxx",  // Required
  "amount": 50000,            // Required (in paise)
  "currency": "INR"          // Optional (default: INR)
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Payment captured successfully",
  "data": { ... }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "error": "Error description",
  "message": "Detailed message"
}
```

