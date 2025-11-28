# VibeForge 🌟

**AI-powered intersectional community for people with multiple passions**

VibeForge is a production-ready web and native mobile app that connects people based on their unique combination of interests. Built with Next.js, Firebase, Gemini AI, and Capacitor for cross-platform deployment.

![VibeForge Banner](https://via.placeholder.com/1200x400/8b5cf6/ffffff?text=VibeForge)

## ✨ Features

- **🎯 AI-Powered Onboarding**: Gemini AI generates unique "Vibe Names" based on your interests
- **📱 Cross-Platform**: Single codebase for Web (PWA), iOS, and Android via Capacitor
- **🔥 Real-time Feed**: Infinite scroll posts with vibe match percentages
- **✨ AI Vibe Spark**: Generate content using Gemini AI with one-click posting
- **🔍 Smart Discovery**: Find people by interests, location, and vibe compatibility
- **👥 Vibe Circles**: Public and private communities for intersectional interests
- **💳 Multi-Platform Payments**: Stripe (Web/Android), StoreKit (iOS), Crypto tipping
- **🎨 Beautiful UI**: Dark mode, glassmorphism, gradient accents with Shadcn/UI

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI, Framer Motion
- **Backend**: Firebase v9 (Auth, Firestore, Storage)
- **AI**: Google Gemini API
- **Native**: Capacitor 6+ (iOS & Android)
- **Payments**: Stripe, Capacitor StoreKit, Ethers.js (Web3)

## 📋 Prerequisites

- Node.js 18+ and npm
- Firebase project ([Create one](https://console.firebase.google.com/))
- Gemini API key ([Get one](https://makersuite.google.com/app/apikey))
- Stripe account (for payments)
- **For iOS**: macOS with Xcode 16+, Apple Developer Account ($99/yr)
- **For Android**: Android Studio

## 🚀 Quick Start

### 1. Clone and Install

\`\`\`bash
git clone <your-repo-url>
cd electric-flare
npm install
\`\`\`

### 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in your keys:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Required environment variables:

\`\`\`env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key

# Stripe Configuration (Optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Apple Configuration (Optional, for iOS)
APPLE_TEAM_ID=your_team_id
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Building for Mobile

### Build Web Assets

\`\`\`bash
npm run build
\`\`\`

This creates a static export in the `out/` directory.

### Sync with Native Platforms

\`\`\`bash
npm run sync
\`\`\`

### iOS Development

\`\`\`bash
npm run ios
\`\`\`

This opens the project in Xcode. You can then:
- Run on iOS Simulator
- Run on a physical device (requires Apple Developer Account)
- Archive for App Store submission

### Android Development

\`\`\`bash
npm run android
\`\`\`

This opens the project in Android Studio.

## 🍎 iOS Build & Publish Guide

### Prerequisites
1. **Apple Developer Account** ($99/year) - [Sign up](https://developer.apple.com/)
2. **Xcode 16+** - Install from Mac App Store
3. **macOS** - Required for iOS development

### Step 1: Configure App ID
1. Go to [Apple Developer Portal](https://developer.apple.com/account/)
2. Navigate to **Certificates, Identifiers & Profiles**
3. Create a new **App ID** with identifier `com.yourname.vibeforge`
4. Enable capabilities: **In-App Purchase**, **Sign in with Apple**

### Step 2: Setup In-App Purchases (Optional)
1. Go to [App Store Connect](https://appstoreconnect.apple.com/)
2. Create a new app
3. Navigate to **Features** → **In-App Purchases**
4. Create a product:
   - **Product ID**: `vibeforge_premium_monthly`
   - **Type**: Auto-Renewable Subscription
   - **Price**: $4.99/month

### Step 3: Build in Xcode
\`\`\`bash
# Build the web assets
npm run build

# Sync with iOS
npm run sync

# Open in Xcode
npm run ios
\`\`\`

In Xcode:
1. Select your **Team** in Signing & Capabilities
2. Update **Bundle Identifier** to match your App ID
3. Select a device or simulator
4. Click **Run** (⌘R) to test

### Step 4: Archive & Upload
1. In Xcode: **Product** → **Archive**
2. Once archived, click **Distribute App**
3. Choose **App Store Connect**
4. Upload to App Store Connect
5. Wait for processing (~10-30 minutes)

### Step 5: Submit for Review
1. Go to [App Store Connect](https://appstoreconnect.apple.com/)
2. Fill in app metadata (screenshots, description, etc.)
3. Submit for review
4. **Review time**: 1-2 weeks typically

### Testing IAP
- Use **Sandbox Testers** in App Store Connect
- Test purchases won't charge real money
- Create test accounts in **Users and Access** → **Sandbox Testers**

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/vibeforge)

### Manual Deploy

\`\`\`bash
npm install -g vercel
vercel
\`\`\`

Add environment variables in Vercel dashboard under **Settings** → **Environment Variables**.

## 🔥 Firebase Setup

1. Create a new Firebase project
2. Enable **Authentication** (Email/Password, Google, Apple)
3. Create a **Firestore Database** (Start in production mode)
4. Enable **Storage** for profile pictures
5. Copy configuration to `.env.local`

### Firestore Security Rules

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.authorId;
    }
  }
}
\`\`\`

## 💳 Payment Integration

### Stripe (Web/Android)
1. Create a [Stripe account](https://stripe.com/)
2. Get your **Publishable Key** and **Secret Key**
3. Add to `.env.local`
4. Test with card: `4242 4242 4242 4242`

### StoreKit (iOS)
- Configured automatically via Capacitor
- Requires App Store Connect setup (see iOS guide above)
- Product ID: `vibeforge_premium_monthly`

### Crypto Tipping
- Uses Ethers.js for Web3 integration
- Disabled on iOS for App Store compliance
- Supports ETH via MetaMask

## 📁 Project Structure

\`\`\`
electric-flare/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── login/             # Authentication
│   ├── onboarding/        # 3-step onboarding
│   ├── feed/              # Home feed
│   ├── discover/          # User discovery
│   ├── circles/           # Communities
│   └── profile/           # User profile
├── components/            # React components
│   ├── ui/               # Shadcn components
│   ├── feed/             # Post cards, create post
│   ├── layout/           # Navbar, footer
│   └── monetization/     # Premium modal
├── contexts/             # React contexts (Auth)
├── lib/                  # Utilities, Firebase config
├── public/               # Static assets
├── ios/                  # iOS native project (Capacitor)
├── android/              # Android native project (Capacitor)
└── capacitor.config.ts   # Capacitor configuration
\`\`\`

## 🎨 Customization

### Theme Colors
Edit `app/globals.css` to customize the color scheme:

\`\`\`css
:root {
  --primary: 263.4 70% 50.4%;  /* Purple */
  --secondary: 240 3.7% 15.9%; /* Dark gray */
  /* ... */
}
\`\`\`

### Interests List
Edit the interests in `app/onboarding/page.tsx` and `app/discover/page.tsx`.

## 🧪 Testing

### Web
\`\`\`bash
npm run dev
\`\`\`

### iOS Simulator
\`\`\`bash
npm run build
npm run sync
npm run ios
\`\`\`

### Android Emulator
\`\`\`bash
npm run build
npm run sync
npm run android
\`\`\`

## 🐛 Troubleshooting

### "Cannot find module" errors
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Capacitor sync issues
\`\`\`bash
npm run build
npx cap sync
\`\`\`

### iOS build fails
- Ensure you're using Xcode 16+
- Check that your Apple Developer account is active
- Verify Bundle Identifier matches your App ID

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📧 Support

For questions or issues, please open a GitHub issue or contact [your-email@example.com](mailto:your-email@example.com).

---

Built with ❤️ using Next.js, Firebase, Gemini AI, and Capacitor
