# PUBLISH GUIDE — Ship PairSphere to the App Store & Google Play without installing anything on your laptop

Everything below is done in a web browser. No Node.js, no npm, no Xcode, no Android Studio.

The path:

```
GitHub (store your code)  →  Expo (cloud build)  →  App Store / Play Store
```

---

## Step 1 — Put PairSphere on GitHub (web upload, no git required)

1. Go to **https://github.com/signup** and create a free account if you don't have one.
2. Sign in, then go to **https://github.com/new**.
3. Fill in:
   - **Repository name:** `pairsphere`
   - **Public** or **Private** — your choice. Private is fine; Expo can read private repos once connected.
   - Leave everything else default. Click **Create repository**.
4. On the new empty repo page, click the link **"uploading an existing file"** (middle of the page).
5. In File Explorer, open `C:\Users\nrampuramanjunatha\Downloads\F24-0418 Utility Upgrades\PairSphere`.
6. **Select all files and folders** (`Ctrl + A`) and drag them into the GitHub upload box.
   - GitHub preserves folder structure. The `src/` folder, `assets/` folder, `App.tsx`, `package.json`, `app.json`, `eas.json`, `babel.config.js`, `tsconfig.json`, and every `.md` file should all appear in the list.
7. Scroll down, type a short message like `Initial upload`, click **Commit changes**.
8. Note your repo URL. It looks like: `https://github.com/YOUR_USERNAME/pairsphere`

> You can re-upload files any time: open the repo → **Add file → Upload files**.

---

## Step 2 — Create a free Expo account

1. Go to **https://expo.dev/signup**.
2. Click **Sign up with GitHub** (easiest — it links both accounts in one click).
3. Confirm your email if asked.

You're now at your Expo dashboard: **https://expo.dev/accounts/YOUR_USERNAME**.

---

## Step 3 — Connect the GitHub repo to Expo

1. In the Expo dashboard, click **Projects** (left sidebar) → **Create a project** (or **Import a project**).
2. Name it **PairSphere** (slug `pairsphere` — must match `app.json`).
3. Open the new project, click **GitHub** in the left menu.
4. Click **Connect a GitHub account** → authorize Expo on GitHub.
5. Pick the `pairsphere` repository → click **Link**.

Expo now sees your code. Every time you upload new files to GitHub, Expo picks them up.

---

## Step 4 — Run your first cloud build with EAS Build

EAS Build compiles your app for iOS and Android on Expo's servers.

1. In your Expo project, click **Builds** (left sidebar) → **Create a build**.
2. Choose platform: **iOS** or **Android** (do one at a time the first time).
3. Choose profile: **preview** (produces a test build you can install on your own phone).
4. Click **Create build**.

The build takes about 10–25 minutes. You can close the tab — Expo emails you when it's done.

When done:
- **Android preview**: downloads as an `.apk` file. Transfer it to your phone, tap to install.
- **iOS preview**: produces a link you open in Safari on your iPhone to install (requires an Apple Developer account — see Step 5).

Repeat with profile **production** when you're ready to submit to the stores.

---

## Step 5 — Developer accounts (required by Apple and Google)

### iPhone (Apple App Store)
1. Go to **https://developer.apple.com/programs/** and enroll — **$99 / year**.
2. Enrollment takes a few days (Apple verifies identity).
3. Once approved, in Expo go to **Project → Credentials → iOS** and click **Add credentials**.
4. Sign in with your Apple ID when prompted. Expo handles certificates automatically.

### Android (Google Play)
1. Go to **https://play.google.com/console** and sign up — **$25 one-time**.
2. Approval usually takes 1–2 days.
3. In Expo go to **Project → Credentials → Android** and follow the **Upload service account key** steps (Expo shows you how to generate one in Google Cloud Console — all web UI).

---

## Step 6 — Submit to the stores (EAS Submit)

After a **production** build finishes:

1. Open the build in your Expo dashboard.
2. Click **Submit to store**.
3. Pick iOS or Android, pick the build, click **Submit**.

Expo uploads the build to App Store Connect / Play Console for you.

### Final steps in each store's console (still browser only)

**App Store Connect** (https://appstoreconnect.apple.com)
- Fill in: app name, description, screenshots (at least 1 for 6.7" iPhone), privacy policy URL, age rating.
- Click **Submit for Review**. Apple reviews in 1–3 days.

**Google Play Console** (https://play.google.com/console)
- Fill in: store listing, screenshots, content rating, target audience, data safety form.
- Promote the build from **Internal testing** → **Production** → **Review release**. Google reviews in a few hours to a few days.

---

## Reference URLs

| What | URL |
|------|-----|
| GitHub signup | https://github.com/signup |
| New GitHub repo | https://github.com/new |
| Expo signup | https://expo.dev/signup |
| Expo dashboard | https://expo.dev |
| EAS Build docs | https://docs.expo.dev/build/introduction/ |
| EAS Submit docs | https://docs.expo.dev/submit/introduction/ |
| Apple Developer | https://developer.apple.com/programs/ |
| App Store Connect | https://appstoreconnect.apple.com |
| Google Play Console | https://play.google.com/console |
| Expo Snack (preview) | https://snack.expo.dev |

---

## Costs summary

| Item | Cost |
|------|------|
| GitHub account | Free |
| Expo account | Free (free tier covers ~30 builds/month) |
| EAS Build free tier | Free, limited queue; paid starts at $19/month for faster builds |
| Apple Developer | **$99 / year** |
| Google Play Console | **$25 one-time** |

You can preview and share your app for free forever. The paid fees above only apply when you want the app listed in the official stores.
