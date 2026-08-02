# Aperture Gallery - API Keys Setup Guide

All code issues have been fixed! Now you just need to add your API credentials to make the app work.

## Current Status
✅ **All code fixes applied**
- Gallery layout fixed
- Error handling improved  
- Memory leaks resolved
- Dev server running

⏳ **Waiting for API Keys**
- Unsplash Access Key (for images)
- InstantDB App ID (for real-time features)

---

## Step 1: Get Your Unsplash API Key

### Option A: Quick Setup (Demo Mode - 50 req/hour)
If you just want to test the app quickly, you can use Unsplash's demo rate (limited to 50 requests per hour):
1. Go to https://unsplash.com/oauth/applications
2. If you haven't created an app yet, click "New Application"
3. Fill in the form:
   - **Application Name:** `Aperture Gallery`
   - **Description:** `A real-time gallery app with live reactions and comments`
   - Check the boxes to accept terms
   - Click "Create Application"
4. On the app details page, copy the **Access Key** (the long string)
5. Update your `.env` file:
   ```
   VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
   ```
6. Restart the dev server (it will auto-reload)

### Option B: Production Setup (1000 req/hour)
Once your app is working, apply for production rate limits:
1. In your Unsplash application settings, click "Apply for Production" 
2. Unsplash will review your app (usually 5-10 business days)
3. Once approved, you'll get 1,000 requests/hour

---

## Step 2: Get Your InstantDB App ID

### Create a Free InstantDB Account
1. Go to https://www.instantdb.com/dash
2. Sign up with your email (or continue with Google)
3. Check your email for verification code and verify
4. Once logged in, click "Create App"
5. Name it `Aperture Gallery`
6. Copy your **App ID** from the app dashboard
7. Update your `.env` file:
   ```
   VITE_INSTANT_APP_ID=your_app_id_here
   ```

---

## Step 3: Restart Dev Server

After updating `.env`, the dev server will automatically reload with your new credentials.

Run:
```bash
npm run dev
```

The app will now:
- ✅ Load images from Unsplash
- ✅ Store reactions and comments in real-time
- ✅ Show live activity feed
- ✅ Sync across tabs instantly

---

## Troubleshooting

**"Cannot load images (401 error)"**
- Make sure your `VITE_UNSPLASH_ACCESS_KEY` is correct and properly saved in `.env`
- Restart the dev server after updating `.env`
- Check that there's no extra whitespace in your key

**"Real-time features not working"**
- Make sure your `VITE_INSTANT_APP_ID` is correct
- Check the browser console for error messages
- Verify InstantDB account is active

**"Port already in use"**
- The app tries ports 5173, 5174, 5175...
- If all are busy, kill other Node processes or restart your computer

---

## File Locations

- **.env file:** `D:\Assignment_Real_Time\gallery-app\.env`
- **Dev server:** Run `npm run dev` from `D:\Assignment_Real_Time\`
- **View app:** http://localhost:5173 (or 5174, 5175, etc.)

---

## Next Steps

1. Get Unsplash Access Key (1-2 minutes)
2. Get InstantDB App ID (1-2 minutes)
3. Update `.env` file with both keys
4. Restart dev server
5. Enjoy Aperture! 🎨

Questions? Check the Unsplash API docs: https://unsplash.com/documentation
Or InstantDB docs: https://www.instantdb.com/docs
