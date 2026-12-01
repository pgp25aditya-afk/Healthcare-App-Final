# Health Companion prototype: how to put it online with Vercel

This folder is a finished website: 9 clickable screens plus a start page. Nothing needs to be built or installed to run it. Every name, price and medical detail is invented sample data.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | Start page with all 9 screens and a "Start the tour" button |
| `home.html`, `care.html`, `book.html`, `meds.html`, `devices.html`, `mind.html`, `why.html`, `goal.html`, `alert.html` | The 9 screens, each with Previous / Next buttons |
| `img/` | Thumbnails for the start page |
| `favicon.svg` | The small icon in the browser tab |
| `vercel.json` | Lets addresses work without ".html" (e.g. `/meds`) |

To preview it on your own laptop first: unzip, then double-click `index.html`.

## Put it online (about 10 minutes, free, no coding)

You need two free accounts: GitHub (stores the files) and Vercel (hosts the site).

### Step 1: put the files on GitHub
1. Go to github.com and sign up (free).
2. Click **+** (top right) → **New repository**.
3. Name it `health-companion-prototype`. Choose **Public** or **Private** (either works with Vercel). Click **Create repository**.
4. On the next page, click the link **uploading an existing file**.
5. Unzip this folder on your laptop. Open it, select **everything inside it** (all files and the `img` folder) and drag them into the GitHub upload area. Use Chrome so the `img` folder uploads with it.
6. Scroll down and click **Commit changes**.

### Step 2: publish it on Vercel
1. Go to vercel.com and sign up with **Continue with GitHub**. Choose the free personal (Hobby) plan.
2. Click **Add New… → Project**.
3. Find `health-companion-prototype` in the list and click **Import**. If it isn't listed, click the option to adjust GitHub app permissions and allow Vercel to see the repository.
4. Leave every setting as it is (the framework preset should be "Other"). Click **Deploy**.
5. After about a minute you get a link like `health-companion-prototype.vercel.app`. That's your live prototype. Open it on your phone too.

### Changing something later
Edit or re-upload a file on GitHub (open the file → pencil icon, or **Add file → Upload files**) and click **Commit changes**. Vercel republishes the site by itself within a minute.

### Optional: a nicer address
In Vercel, open the project → **Settings → Domains** to change the `.vercel.app` name, if the one you want is free.

## Before you present
- Put the link on the deck's interface slide and in the speaker notes.
- Don't rely on the live site during the talk (Wi-Fi fails). The deck already shows the five screens.
- The banner on every page says this is a concept with sample data and not affiliated with any insurer. Keep it.
