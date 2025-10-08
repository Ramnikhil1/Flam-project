# Android + Web Computer Vision Demo (NDK + OpenCV + JNI + TypeScript)

A **two-part** project demonstrating the same computer-vision pipeline on **Android (NDK + OpenCV via JNI)** and on the **Web (TypeScript + React + OpenCV.js)**.

> **Submission note:** Due **Thursday, October 9 (EOD, your timezone)**. Make sure you **commit & push** this repo (public or shareable private) or your submission may not be evaluated.

---

## Quick Links

- [Features](docs/FEATURES.md)
- [Architecture](docs/ARCHITECTURE.md)
- Android setup: [docs/ANDROID_SETUP.md](docs/ANDROID_SETUP.md)
- Web setup: [docs/WEB_SETUP.md](docs/WEB_SETUP.md)
- Screenshots/GIFs: [`docs/media/`](docs/media/)
- License: [LICENSE](LICENSE)

---

## Project Structure

```
.
├── android/                      # Android app (Kotlin + JNI + OpenCV, CameraX)
│   ├── app/
│   ├── cpp/                      # C++ image ops via OpenCV
│   ├── CMakeLists.txt
│   └── README.md
├── web/                          # Web app (TypeScript + React + Vite + OpenCV.js)
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── docs/
│   ├── FEATURES.md               # Features implemented
│   ├── ARCHITECTURE.md           # Data flow & layering
│   ├── ANDROID_SETUP.md          # NDK + OpenCV setup
│   ├── WEB_SETUP.md              # Node/Vite + OpenCV.js setup
│   └── media/                    # Put screenshots and GIFs here
├── .gitignore
└── LICENSE
```

---

## How to Run

### Android
1. Follow **[docs/ANDROID_SETUP.md](docs/ANDROID_SETUP.md)**.
2. Open `android/` in **Android Studio** (AGP 8+, Gradle 8+, JDK 17).
3. Build & run on a device with camera permissions.

### Web
1. Follow **[docs/WEB_SETUP.md](docs/WEB_SETUP.md)**.
2. `cd web && npm install && npm run dev`
3. Open the printed localhost URL and allow camera permissions.

---

## Screenshots / GIFs

Place them under `docs/media/` and reference from:
- `docs/FEATURES.md` (for visual proof)
- `README.md` (optional showcase)

See **[docs/FEATURES.md](docs/FEATURES.md)** for a sample layout and file names.

---

## Notes

- Android uses **CameraX** to stream frames → **JNI** → **OpenCV (C++)** → back to UI.
- Web uses **getUserMedia** → **OpenCV.js** (WASM) to run the same filters.
- Minimal, modular code so you can extend filters easily.
