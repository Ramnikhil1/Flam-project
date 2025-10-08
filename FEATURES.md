# Features Implemented (Android + Web)

This project demonstrates a **consistent CV pipeline** on both Android and Web.

## Android
- Live **CameraX** preview.
- **JNI bridge** to C++.
- **OpenCV** (C++) grayscale + Canny edge detection.
- Real-time FPS overlay.
- Graceful permission handling.

## Web
- Live webcam using **MediaDevices.getUserMedia**.
- **OpenCV.js** (WASM) grayscale + Canny edge detection.
- Toggle between **Original / Grayscale / Edges**.
- FPS indicator.

## Visual Proof (Screenshots / GIF)
Add these files under `docs/media/` (sample names):
- `android-preview-1.png` – Original camera preview.
- `android-edges.gif` – Edges pipeline in action.
- `web-preview-1.png` – Web original view.
- `web-edges.gif` – Web edges pipeline.

Reference in markdown like:
```md
![Android Edges](media/android-edges.gif)
![Web Edges](media/web-edges.gif)
```
