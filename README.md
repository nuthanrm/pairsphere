# PairSphere

A mobile app (iOS + Android) where **couples meet other couples** to make friends — through matching, interest circles, local events, spontaneous meetups, and travel.

Built with **Expo + React Native + TypeScript**.

---

## Features

- **Discover** — Swipe through nearby couple profiles with filters (Nearby, Open to Hang, Verified, Shared Interests).
- **Circles** — Join themed communities (Foodie Couples, Adventure Duos, Parent Pairs, etc.).
- **Events** — Browse curated couples meetups, RSVP, or host your own — with built-in icebreakers.
- **Travel Mode** — Add trips and discover couples at your destination.
- **Chats** — 1-on-1 and group chats with matched couples.
- **Open to Hang** — Quick toggle for spontaneous weekend meetups.
- **Verified Profiles** — Both partners must confirm the account for trust & safety.
- **Beautiful UI** — Clean, modern design with a warm couples-themed palette.

---

## Prerequisites

1. **Install Node.js (LTS)** → https://nodejs.org
2. **Install Expo CLI (comes with npx, no global install needed)**
3. **Install the Expo Go app** on your iPhone or Android phone
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

---

## Run it

```bash
cd PairSphere
npm install
npx expo start
```

Then:
- **iPhone**: open the Camera app and scan the QR code shown in your terminal.
- **Android**: open Expo Go and scan the QR code.
- The app will load instantly on your device — no App Store required for testing.

To run in simulators:
```bash
npm run ios      # requires Xcode (macOS)
npm run android  # requires Android Studio emulator
```

---

## Project Structure

```
PairSphere/
├── App.tsx                      # Entry point, onboarding gate
├── app.json                     # Expo config (name, icons, bundle IDs)
├── package.json
├── tsconfig.json
├── babel.config.js
├── assets/                      # Icons, splash (replace with branded art)
└── src/
    ├── theme.ts                 # Colors, spacing, typography tokens
    ├── types.ts                 # Shared TS types
    ├── data/mock.ts             # Mock couples, circles, events, trips, chats
    ├── navigation/
    │   └── RootNavigator.tsx    # Bottom tabs + nested stacks
    ├── components/
    │   ├── Button.tsx
    │   ├── Header.tsx
    │   └── Tag.tsx
    └── screens/
        ├── Onboarding.tsx       # 3-slide intro + couple signup
        ├── Discover.tsx         # Swipe deck of couples
        ├── CoupleDetail.tsx
        ├── Circles.tsx          # Interest communities
        ├── Events.tsx
        ├── EventDetail.tsx
        ├── Travel.tsx           # Trips + destinations
        ├── Chats.tsx
        ├── ChatRoom.tsx         # Working chat UI with send
        └── Profile.tsx          # Your couple profile + settings
```

---

## What's mocked vs. real

Everything is **fully functional on-device**, but data is currently loaded from `src/data/mock.ts`. To ship for real, wire up:

| Area | Suggested Backend |
|---|---|
| Auth & couple verification | Firebase Auth / Clerk / Supabase |
| Profiles, matches, events | PostgreSQL + Node/Express or Supabase |
| Realtime chat | Socket.io / Firebase Realtime DB / Supabase Realtime |
| Maps for "Nearby" | Mapbox or Google Maps SDK |
| Images | Cloudinary / S3 |
| Push notifications | Expo Notifications (built-in) |

---

## Build for the stores

```bash
npm install -g eas-cli
eas build --platform ios
eas build --platform android
```

See https://docs.expo.dev/build/introduction/

---

## Next steps I'd suggest

1. Add real auth (Clerk or Supabase) + couple verification flow.
2. Build backend APIs or move to Supabase (fastest).
3. Add push notifications for new matches, messages, and event RSVPs.
4. Add a Map view for Nearby couples.
5. In-app payments for premium events or features.
