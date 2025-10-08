# Architecture Overview

## Layering

```
Android:
[CameraX] -> [ImageProxy YUV] -> [JNI] -> [C++ OpenCV Mat] -> [Filters] -> [RGBA Mat] -> [Bitmap] -> [UI Surface]

Web:
[getUserMedia] -> [HTMLVideoElement] -> [Canvas 2D] -> [OpenCV.js Mat] -> [Filters] -> [Canvas Output]
```

## JNI: Frame Flow (Android)
1. **CameraX** provides `ImageProxy` in YUV_420_888.
2. Convert to **cv::Mat** (Y channel or full YUV → RGBA).
3. Apply filters (grayscale, Canny).
4. Convert `cv::Mat` → `jbyteArray` (RGBA) → render on Android UI.

## TypeScript: Frame Flow (Web)
1. Request camera via `navigator.mediaDevices.getUserMedia`.
2. Draw `video` frame to an offscreen **canvas**.
3. Convert to `cv::Mat` using OpenCV.js.
4. Apply filters, show result on output canvas.

## Shared Concepts
- **Frame cadence** ties to display refresh or requestAnimationFrame.
- **Avoid copies**: reuse Mats/arrays to reduce GC pressure.
- **Threading**: Android processing on background executor; Web in main thread (can move to WebWorker if needed).

## Extensibility
Add a new filter:
- Android: implement in `cpp/filters.cpp` and expose via JNI.
- Web: implement in `src/filters.ts` and add a menu toggle.
