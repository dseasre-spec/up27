# ركنية — Ruknia Sports App

A production-ready Arabic RTL sports news and live broadcast app built with **Expo React Native** and **Firebase Firestore**.

---

## 📱 Features

- **Live Broadcasts** — Real-time live match cards with pulsing LIVE indicators
- **Hero Slider** — Auto-rotating featured news carousel
- **Latest News** — Full article feed with category tags
- **Realtime Updates** — Firestore `onSnapshot` keeps data live automatically
- **Pull-to-Refresh** — Manual data refresh support
- **Dark Theme** — Full dark UI with the Tajawal Arabic font
- **RTL Layout** — Full right-to-left Arabic layout

---

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| Expo SDK | 51 |
| React Native | 0.74 |
| React | 18 |
| Firebase (Modular) | v10 |
| Tajawal Font | @expo-google-fonts |

---

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ruknia.git
cd ruknia
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npx expo start
```

Then scan the QR code with **Expo Go** on your Android or iOS device.

---

## 🔥 Firebase Setup

### Step 1 — Create a Firestore collection

In your [Firebase Console](https://console.firebase.google.com):

1. Open your project **ruknia-de837**
2. Go to **Firestore Database** → Create database
3. Choose **Start in test mode** for development
4. Create a collection named `articles`

### Step 2 — Add sample documents

Each document in the `articles` collection should have these fields:

```json
{
  "title": "مباشر: مباراة العراق اليوم",
  "summary": "تابع أحداث المباراة لحظة بلحظة",
  "image_url": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
  "category": "مباريات",
  "is_featured": true,
  "is_live": true,
  "video_url": "https://example.com/live",
  "created_at": "<Timestamp>"
}
```

### Step 3 — Seed automatically (optional)

You can call `seedSampleArticles()` from `src/api/articlesApi.js` once to populate Firestore with demo data.

### Step 4 — Firestore Security Rules (Production)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /articles/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 📂 Project Structure

```
ruknia/
├── App.js                        # Root component (fonts, RTL, SafeAreaProvider)
├── app.json                      # Expo configuration
├── babel.config.js
├── package.json
├── assets/
│   ├── icon.png
│   ├── splash.png
│   ├── adaptive-icon.png
│   └── favicon.png
└── src/
    ├── config/
    │   └── firebase.js           # Firebase initialization
    ├── theme/
    │   └── colors.js             # Design tokens
    ├── api/
    │   └── articlesApi.js        # Firestore subscriptions & seeding
    ├── components/
    │   ├── Header.js             # App header with tab navigation
    │   ├── HeroSlider.js         # Auto-rotating featured slider
    │   ├── NewsCard.js           # Article card
    │   ├── LiveCard.js           # Live broadcast card
    │   └── SectionHeader.js     # Section title component
    └── screens/
        └── HomeScreen.js         # Main home screen
```

---

## 🏗️ Build with EAS

### Install EAS CLI

```bash
npm install -g eas-cli
eas login
```

### Configure EAS

```bash
eas build:configure
```

### Build for Android

```bash
npx expo prebuild
npx eas build -p android
```

### Build for iOS

```bash
npx eas build -p ios
```

---

## 🎨 Design Tokens

| Token | Value | Usage |
|---|---|---|
| `background` | `#161A20` | App background |
| `card` | `#1E2330` | Card backgrounds |
| `primary` | `#00C764` | CTAs, indicators |
| `accent` | `#D4E857` | Highlights |
| `destructive` | `#EF4444` | LIVE badge |
| `foreground` | `#F5F5F5` | Primary text |

---

## 📄 License

MIT © Ruknia 2024
