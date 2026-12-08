# Seon Study Room • Adaptive Student Companion (Windows App)
### Playful Neo-Pop & Soft Neubrutalism Solo Study Sanctuary

A dedicated, private Windows desktop companion app designed for calm, focused, and guilt-free daily studying.

---

## 🚀 How to Launch the Windows App

You have multiple convenient ways to launch the app:

### Option 1: Desktop Shortcut (Recommended)
Double-click the **Seon Study Room** shortcut on your Windows Desktop:
- `C:\Users\LENOVO\Desktop\Seon Study Room.lnk`
- Comes with the custom Pomi mascot icon and runs in a dedicated application window (no browser URL bar or distractions).

### Option 2: Native Executable (`.exe`)
Double-click:
```
C:\Users\LENOVO\OneDrive\Documents\Student 2\SeonStudyRoom.exe
```
- Standalone Windows GUI application compiled with .NET.
- Zero dependencies required: embeds a local HTTP listener, isolates user data, and opens directly in full application window mode.

### Option 3: Quick Batch Launcher
Double-click:
```
C:\Users\LENOVO\OneDrive\Documents\Student 2\start-app.bat
```

### Option 4: Local Node.js Server
If you prefer running via command line or in a browser:
```powershell
npm start
# or: node server.js
```
Then visit: **[http://127.0.0.1:3000/](http://127.0.0.1:3000/)**

---

## 🔒 100% Local & Solo-User Architecture

As requested, all multi-user, cloud, database, ranking, and sync systems have been completely removed:

1. **No User Login or Registration**:
   - The app boots directly into **My Day**.
   - No passcode, no student IDs, and no account creation required.
   - All actions (adding homework, checking off schedule events, editing timetable slots, starting focus timers) work immediately without gating or login prompts.
   - You can customize your display name (e.g. "Scholar" or your personal name) and desk buddy mascot anytime via the **Settings (⚙️)** button in the header.

2. **No External Database or Cloud Sync**:
   - Zero external databases (Supabase completely removed).
   - All state is stored locally on your device in browser `localStorage` and continuously mirrored to `%LOCALAPPDATA%\SeonStudyRoom\local_state.json`.
   - Data persists across system restarts and browser cache clears.
   - Built-in **Export JSON** and **Import JSON** backups in the Rewards tab and Settings modal for 1-click manual backups.

3. **No Competitive Rankings**:
   - Removed all public/campus streak leaderboards and toxic competitive tables.
   - Replaced by **My Study Rhythm & Milestones**: a solo achievement dashboard showing your lifetime study time, unbroken streak, personal digital sticker swags, and daily hydration sips.

---

## 🖥️ Screen Views & Features

### 1. 📅 My Day (Daily Rhythm & Routine)
- **Live Greeting & Mascots**: Live status with Pomi the Bunny and Barnaby the Sleep Bear.
- **Hydration Tracker**: "+ Sip 250ml" logger with animated cup filling.
- **Daily Rhythm Timeline**: Classes, Focus blocks, and Downtime with 1-click checkboxes.
- **Feeling Tired? Push Study to Tomorrow**: Reschedule focus sessions with zero guilt and zero streak penalty.
- **Campus Bag Checklist**: Pack your essential gear with instant toggles.

### 2. 📚 Homework Hub (Assignments & Micro-Sprints)
- **Micro-Chunker**: Automatically breaks assignments into bite-sized 20–25 minute micro-sprints.
- **Focus Block Quick Launch**: Jump straight into the Focus Room with an active homework task queued.
- **Filters**: Quickly filter tasks by *To Do*, *Working On*, and *Completed*.

### 3. ⏱️ Cozy Focus Room (Timer & Synthesized Soundscapes)
- **Circular SVG Countdown**: Smooth, animated progress ring with Anton typography.
- **Pace Presets**: 15m Quick, 25m Classic, 45m Deep, and 60m Surge.
- **Synthesized Ambient Soundscapes**: Powered 100% locally by the Web Audio API (no internet or MP3 files needed):
  - 🌧️ *Gentle Rain*
  - ☕ *Cozy Cafe*
  - 🪵 *Fireplace Hearth*
  - 🎵 *Calm Chimes*
- **Barnaby's Care Corner & Box Breathing**: Guided 4s-4s-4s relaxing visual guide for study breaks.

### 4. 🎖️ Rewards & Achievements (Solo Gamification)
- **50 Character Digital Sticker Swags**: Earn unique cartoon badges across Red Dead Redemption 2, Arcane, and Marvel universes (Arthur Morgan, John Marston, Dutch, Jinx, Vi, Silco, Ekko, Spider-Man, Iron Man, Wolverine, Deadpool, etc.), each with relatable dialogues and character quotes.
- **Weekly Swag Milestones**: Hard-to-get swags awarded for 6+ glasses hydration every day of the week, 3+ hours single-day deep study, full-week streaks, and homework completions.
- **Study & Focus Analytics**: Deep dive into your daily and weekly rhythm, focus minutes, and completion velocity.

### 5. 🛠️ Build Yourself (Daily Habits & Rule Challenges)
- **Daily Refreshing Habits**: To-do list that automatically unchecks every day at midnight (brush teeth, morning stretch, read 10 pages) with add and delete controls.
- **Calendar Rule Challenges**: Mini calendar grids for tracking daily commitments (e.g. daily exercise). Green ticks, red crosses, and neutral days. Tapping opens an enlarged interactive calendar with streak tracking, reminder times, and editing.

---

## 📱 Mobile App & Local Wi-Fi Sync (Zero Cloud Database)

You have a complete **native Android mobile app** setup and can run/install Seon Study Room on your mobile phone in two ways:

---

### Method 1: Native Android Mobile App (APK & Android Studio)
A complete native Android project has been generated and configured in the `android/` directory using Ionic Capacitor with native plugins:
- **Package Name**: `com.seon.studyroom`
- **Native Permissions**: Configured for local Wi-Fi sync (`ACCESS_WIFI_STATE`, `usesCleartextTraffic`), camera QR scanning (`CAMERA`), and local notifications (`POST_NOTIFICATIONS`, `SCHEDULE_EXACT_ALARM`).
- **Native Integrations**:
  - Native Android system tray notifications (works even with screen locked or app in background).
  - Android hardware back button handler (safely closes modals before exiting).
  - Android status bar theming matching the cozy neo-pop aesthetic.

#### How to Build the Native Android APK:
1. **Via Android Studio (Easiest & Recommended)**:
   - Open [Android Studio](https://developer.android.com/studio).
   - Click **Open** and select the folder:
     ```
     C:\Users\LENOVO\OneDrive\Documents\Student 2\android
     ```
   - Click **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
   - Once completed, Android Studio will pop up a notification with a link to locate your `app-debug.apk` file.
   - Or simply connect your phone with a USB cable (USB Debugging enabled) and click the green **Run ▶️** button in Android Studio to install directly on your device!
2. **Via One-Click Batch Script**:
   - Double-click `build-apk.bat` in the project root to automatically bundle assets and compile the APK via Gradle.
3. **Synchronizing Future Changes**:
   - Anytime you make edits to the code or UI, run:
     ```powershell
     npm run mobile:sync
     ```
   - This copies the latest assets and updates the native Android project immediately.

---

### Method 2: Instant PWA Mobile App (Zero Compilation Required)
If you don't have Android Studio installed and want to install the app onto your phone right away:
1. Ensure both your laptop and phone are connected to the same Wi-Fi.
2. Run `start-app.bat` or `node server.js` on your laptop.
3. On your phone browser (Chrome, Edge, Samsung Internet, or Safari on iOS), scan the QR code from the laptop Settings modal or visit:
   ```
   http://<laptop-ip>:3000
   ```
4. Tap the browser menu (⋮) and select **"Install app"** or **"Add to Home Screen"**.
5. The app installs directly onto your phone home screen and app launcher with its own app icon. It runs full-screen with offline caching, local notifications, and Wi-Fi sync!

---

### How Local Wi-Fi Sync Works:
1. **Work on Laptop at Night**: Add tasks, events, complete homework, and log study time on your laptop.
2. **Take Your Phone to College**: The mobile app runs fully offline. Add homework, check off bag items, or log habits while on campus.
3. **Automatic & Manual Wi-Fi Sync at Home**: Once back home with your phone and laptop connected to the same Wi-Fi network:
   - The app automatically syncs every 30 seconds.
   - Or tap the **Sync Now** button for immediate sync.
   - Changes from both devices (events, homeworks, habits, challenges, deletions, coins) are cleanly merged without overwriting each other.

### Pairing Your Phone with Your Laptop:
1. On your laptop, open **STUDY DESK SETTINGS** (⚙️ button in the top right).
2. Switch to the **📱 Device Sync & QR** tab (hidden inside settings to keep casual desktop users undistracted).
3. Under **Show QR Code (Laptop Host)**, you will see a QR code and your local Wi-Fi URL (e.g. `http://192.168.1.4:3000`).
4. On your phone:
   - Either scan the QR code with your phone camera, which opens the app and pairs automatically.
   - Or open your phone app, navigate to Settings → Device Sync → **Scan QR Code**, and tap **Connect & Pair Device**.
5. Both **Portrait** and **Landscape** orientations are supported with responsive neo-brutalist layouts.
