# CrashGuard SOS

Multi-parameter crash detection and emergency SOS mobile app built for the **Emergency Care that Saves Crash Victims** hackathon theme.

## Features
- **4-Signal Sensor Fusion:** Combines accelerometer impact G-force (40%), GPS speed drop (30%), gyroscope rollover/spin (20%), and post-impact stillness (10%) to filter out false positives.
- **Clean Driver UI + Telemetry Toggle:** Distraction-free monitoring screen with a top-left **Settings** drawer to toggle live telemetry charts and fusion calibration sliders.
- **15-Second False-Alarm Safeguard:** Full-screen countdown with siren audio, vibration, and a one-tap cancel button.
- **Responder Hub & Trauma Map:** Live crash pin, nearest 24-hour hospitals, Golden-Hour timer, ICE medical card, and copyable SMS/112 dispatch payload.

## Automatic Android APK Build (GitHub Actions)
Pushing this repository to GitHub (`main` branch) automatically builds and publishes an installable `CrashGuard-SOS.apk` under **Releases**—no local Android Studio required.

## Optional Local Android Build
```bash
npm install
npm run cap:setup
cd android && ./gradlew assembleDebug
```
The compiled APK will be created at `android/app/build/outputs/apk/debug/app-debug.apk`.
