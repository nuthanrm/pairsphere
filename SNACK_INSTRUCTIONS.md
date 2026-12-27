# Running PairSphere on your phone with Expo Snack

Expo Snack is a free website that runs Expo/React Native projects in the cloud and streams them to the Expo Go app on your phone. No installs on your laptop.

---

## 1. Install Expo Go on your phone

| Phone | Where | Search for |
|-------|-------|-----------|
| iPhone | App Store | **Expo Go** |
| Android | Google Play | **Expo Go** |

Open the app once after installing so it finishes setup.

---

## 2. Create a free Expo account (optional but recommended)

1. Go to **https://expo.dev/signup** in any browser.
2. Sign up with email or GitHub.

Signing in lets you save your Snacks and connect them to builds later.

---

## 3. Open Snack

Go to **https://snack.expo.dev** in a browser.

Sign in (top right) with the Expo account from Step 2.

---

## 4. Load the PairSphere code into Snack

### Easiest path — Import from GitHub (recommended)

1. First follow **`PUBLISH_GUIDE.md` → Step 1** to upload the `PairSphere` folder to GitHub via the web (no git needed).
2. Back in Snack, in the left sidebar look for **"Import git repository"** (cloud-with-arrow icon).
3. Paste your repo URL: `https://github.com/YOUR_USERNAME/pairsphere`
4. Click **Import**. All files appear in Snack.

### Manual path — Paste files

1. In Snack, use the **+ New file** button in the left sidebar to recreate this structure:
   ```
   App.tsx
   app.json
   src/
     data/mock.ts
     navigation/RootNavigator.tsx
     screens/Onboarding.tsx
     screens/... (every file under src/screens)
     components/... (every file under src/components)
     theme/... (every file under src/theme)
   ```
2. Open each file on your laptop in Notepad (right-click file → Open with → Notepad), copy the contents, paste into the matching Snack file.
3. Open `package.json` on your laptop. In Snack's left sidebar click **Dependencies** and add each package listed under `"dependencies"` (Snack auto-installs common ones).

---

## 5. Connect your phone

In Snack's right panel pick **"My Device"**. A QR code appears.

- **iPhone:** open Camera app → point at QR → tap the Expo Go banner.
- **Android:** open Expo Go → tap **Scan QR code** → point at QR.

Your phone connects to the Snack. PairSphere launches. Any edit you make in Snack reloads on your phone within a second.

---

## Known Snack limitations

- Snack installs **only the dependencies listed in `package.json`**. All of PairSphere's deps (`@react-navigation/*`, `expo-status-bar`, `react-native-safe-area-context`, `react-native-screens`, `react-native-gesture-handler`, `@expo/vector-icons`) are fully supported.
- Snack projects can't be published to the App Store directly. Use the cloud build path in `PUBLISH_GUIDE.md` for that.
- If Snack shows a "SDK version" prompt, pick the latest (SDK 52 or newer).

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| QR scan does nothing | Make sure Expo Go is installed and your phone is on Wi-Fi. |
| "Unable to resolve module ..." | Open Dependencies panel in Snack and add the missing package. |
| App crashes on launch | Click the **Logs** tab at the bottom of Snack for the error. |
| Phone and laptop on different Wi-Fi | Switch to **Tunnel** mode in Snack's device panel. |
