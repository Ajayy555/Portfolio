# Deployment Guide for Monorepo (Free Tier)

Since your project is a **Monorepo** (it has an outer `package.json` and separate `apps/api` and `apps/web`), you will push the **entire folder as one single repository to GitHub**. Vercel and Render are smart enough to handle the outer `package.json` and deploy only what they need.

Here is the exact step-by-step process.

## Step 1: Push everything to GitHub
Do not split the API and Web. Push the whole main folder.
```bash
git add .
git commit -m "Ready for production launch"
git push origin main
```

---

## Step 2: Deploy Backend to Render (Free)

Render will host your Node.js/Express API.

1. Go to [render.com](https://render.com) and sign in.
2. Click **New +** -> **Web Service**.
3. Connect your GitHub account and select your full repository.
4. Configure the service like this:
   * **Name:** `ajay-api`
   * **Region:** Singapore (or closest to India)
   * **Branch:** `main`
   * **Root Directory:** *(Leave this blank! Do not type anything here)*
   * **Runtime:** `Node`
   * **Build Command:** `npm install --include=dev && npm run build --workspace=@portfolio/api`
   * **Start Command:** `npm run start --workspace=@portfolio/api`
5. **Environment Variables:** 
   * Add all your backend variables from your `.env` (like `ELEVENLABS_API_KEY`, `GROQ_API_KEY`, `SUPABASE_URL`, etc).
   * **Set `NODE_ENV` to `production`**
6. Click **Create Web Service**. 
7. Once it's live, copy the API URL (e.g., `https://ajay-api.onrender.com`). You will need this for Vercel.

---

## Step 3: Deploy Frontend to Vercel (Free)

Vercel will host your React/Vite website. It has excellent support for monorepos.

1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New...** -> **Project**.
3. Import the exact same GitHub repository.
4. Configure the project:
   * **Project Name:** `ajay-portfolio`
   * **Framework Preset:** `Vite`
   * **Root Directory:** Click "Edit" and select `apps/web`. Vercel will automatically understand the outer `package.json`.
   * **Build Command:** *(Leave default, Vercel auto-detects `npm run build` for the web app)*
5. **Environment Variables:**
   * Add `VITE_API_URL` and set its value to your Render backend URL (e.g., `https://ajay-api.onrender.com`).
6. Click **Deploy**.
7. Vercel will give you a live URL (e.g., `https://ajay-portfolio.vercel.app`).

---

## Step 4: Link them together (CORS)

Right now, your API is live and your Web is live, but your API will block requests from the Web for security (CORS). Let's fix that.

1. Go back to your **Render Web Service** dashboard.
2. Go to **Environment** variables.
3. Add a new variable called `WEB_ORIGIN`.
4. Set its value to your live Vercel URL (e.g., `https://ajay-portfolio.vercel.app`). *Make sure there is no trailing slash `/` at the end.*
5. **Manual Deploy** the Render service to apply the new variable.

## Step 5: Test the Live Site

Go to your Vercel URL and check:
1. Does the portfolio load?
2. Does the AI widget open and respond to chat?
3. Tap the mic and speak — does the voice assistant reply?
4. Download the resume to ensure the PDF works.
