# FeelWheel - Emotion Scale Tool (EST) Frontend

A mobile-focused emotion tracking and wellness web app built with Next.js, shadcn/ui, and Tailwind CSS.

## 🎨 Design Features

- **Warm & Calming Theme**: Beige background with vibrant orange primary buttons matching the FeelWheel brand
- **Mobile-First**: Optimized for mobile devices with touch-friendly interactions
- **Smooth Animations**: Professional animations for scanning, processing, and transitions
- **Multi-Emotion Support**: Displays complex emotion combinations (Joy+Trust, Sadness+Fear, etc.)
- **Story-Driven Insights**: Actionable recommendations based on emotional patterns

## 📱 Pages

### 1. Homepage (`/`)
- Welcome dashboard with current feeling display
- Multi-layer emotion visualization sphere
- Quick access to New Scan, History, and Insights
- Persistent chat support bubble

### 2. Camera Scanner (`/scan`)
- Dark-themed camera interface
- EST detection frame with corner brackets
- Real-time scanning indicators
- Professional scanning UI

### 3. Processing (`/processing`)
- Animated detection progress
- Step-by-step status updates
- Progress bar with percentage
- Auto-redirect to results

### 4. Results (`/results`)
- Multi-emotion combinations display
- Overall emotion sphere with multiple color layers
- Animated emotion breakdown bars
- Confidence badge and scan details
- Share and Rescan actions

### 5. History (`/history`)
- **LARGER** weekly timeline with bigger emojis and trend indicators
- Individual emotion trends (↗️↘️→)
- Expandable cards with contextual titles (Evening, Morning, Night)
- Location and time-based scan organization
- Tap-to-expand for detailed views

### 6. Insights (`/insights`)
- Story-driven narrative with growth timeline
- Life pattern recognition (Home = trust sanctuary, Coffee shops = joy boosters)
- Actionable recommendations with specific timing
- Color-coded insight cards (green=do, red=avoid, blue=optimal, yellow=warning)
- Growth metrics and progress tracking

### 7. Chat Support (`/chat`)
- Context-aware AI responses
- Suggested action cards (breathing exercises, journaling, music)
- Quick reply buttons
- Real-time chat interface

### 8. Settings (`/settings`)
- User profile display
- Notification preferences
- Privacy controls
- Data export options
- About information

## 🎨 Theme Colors

Based on the FeelWheel brand:
- **Background**: Warm beige (#F5F1E8)
- **Primary**: Vibrant orange (#FF6B35)
- **Cards**: Pure white with shadows
- **Text**: Dark gray
- **Emotion Colors**: 
  - Joy: Yellow/Gold
  - Trust: Green
  - Fear: Blue
  - Surprise: Purple
  - Sadness: Pink
  - Anger: Red
  - Disgust: Dark Green
  - Anticipation: Light Green

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Language**: TypeScript

## 🎯 Key Features

✅ **Multi-emotion combinations** - Complex emotional blends (Joy+Trust, Sadness+Fear)
✅ **Individual emotion trends** - Track each emotion separately with directional indicators
✅ **Story-driven insights** - Actionable, decision-focused recommendations
✅ **Larger timeline elements** - Enhanced weekly overview with bigger emojis
✅ **Contextual scan titles** - Time and location-based naming
✅ **Professional scanning UI** - Inspired by modern scanning apps
✅ **Persistent chat support** - Context-aware emotional guidance
✅ **Smooth animations** - Calming, wellness-focused transitions

## 📝 Project Structure

```
frontend/
├── app/
│   ├── page.tsx              # Homepage/Dashboard
│   ├── scan/page.tsx         # Camera Scanner
│   ├── processing/page.tsx   # Processing Screen
│   ├── results/page.tsx      # Results Display
│   ├── history/page.tsx      # Scan History with Timeline
│   ├── insights/page.tsx     # Story-driven Insights
│   ├── chat/page.tsx         # Chat Support
│   ├── settings/page.tsx     # Settings
│   ├── layout.tsx            # Root Layout
│   └── globals.css           # Global Styles & Theme
├── components/
│   └── ui/                   # shadcn/ui components
├── lib/
│   └── utils.ts              # Utility functions
└── README.md
```

## 🎨 Design Philosophy

The app follows a **warm, therapeutic design** approach:
- Calming color palette to reduce anxiety
- Smooth animations to create a sense of flow
- Clear visual hierarchy for easy scanning
- Touch-friendly interactions for mobile
- Story-driven content that feels personal and actionable

## 📱 Mobile Optimization

- Viewport configured for mobile devices
- Touch-friendly button sizes (minimum 44px)
- Swipe gestures for navigation
- Fixed bottom buttons for easy thumb access
- Responsive design for various screen sizes
- PWA-ready structure

## 🔮 Future Enhancements (Backend Integration)

- Real camera access via getUserMedia()
- Image processing for EST detection
- User authentication and profiles
- Database storage for scan history
- Analytics and pattern detection
- Push notifications for scan reminders
- Data export functionality

---

**Made with ❤️ for emotional wellness**
