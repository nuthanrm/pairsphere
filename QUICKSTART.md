# QUICKSTART — Run PairSphere on your phone in ~10 minutes

You do **not** need to install anything on your laptop. Everything happens on your phone and in a web browser.

---

## Step 1 — Install Expo Go on your phone

- **iPhone:** open the App Store, search **"Expo Go"**, install it.
- **Android:** open Google Play, search **"Expo Go"**, install it.

(Expo Go is the free app that will run PairSphere on your phone.)

---

## Step 2 — Open Expo Snack in a browser

On your laptop (or even your phone), open:

> **https://snack.expo.dev**

Click **"Create a Snack"** (or just wait — a blank snack opens by default).

---

## Step 3 — Load PairSphere into the Snack

Pick whichever is easiest:

### Option A (easiest, recommended): Import from GitHub
1. First upload the `PairSphere` folder to GitHub — see `PUBLISH_GUIDE.md` Step 1 (no git needed, web upload only).
2. In Snack, click the **"Import git repository"** button (left sidebar, looks like a cloud/download icon).
3. Paste your GitHub repo URL, e.g. `https://github.com/YOUR_USERNAME/pairsphere`.
4. Click **Import**. Snack will load every file automatically.

### Option B: Paste files manually
1. In Snack's left sidebar, create the same folder structure as in `PairSphere/src/`.
2. Open each file on your laptop (right-click → Open with → Notepad), copy the contents, paste into the matching Snack file.
3. Also paste `App.tsx`, `package.json` (dependencies section only), and `app.json`.

---

## Step 4 — Scan the QR code with your phone

- On the right side of Snack, click the **"My Device"** tab.
- A QR code appears.
- **iPhone:** open the Camera app, point it at the QR code, tap the Expo Go notification.
- **Android:** open Expo Go, tap **"Scan QR code"**, point it at the screen.

PairSphere will load on your phone in a few seconds. Any edit you make in Snack reloads instantly on your phone.

---

## When you are ready to publish to the App Store / Google Play

Open **`PUBLISH_GUIDE.md`** — it walks you through the fully cloud-based publishing path (no laptop tools required).
