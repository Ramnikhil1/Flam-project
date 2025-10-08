# Android Setup (NDK + OpenCV)

## Prerequisites
- **Android Studio** (Giraffe/Flamingo or newer)
- **SDK**: 24+
- **NDK**: r26+
- **CMake**: 3.22+
- **JDK**: 17
- **OpenCV Android SDK** (download zip from opencv.org)

## Steps
1. Unzip **OpenCV-android-sdk** somewhere, e.g. `~/SDKs/OpenCV-android-sdk`.
2. Copy `sdk/native/jni/include` to `android/opencv/include` (or point CMake to the SDK root).
3. Copy prebuilt libs for your ABIs to `android/opencv/sdk/native/libs/` (or update `CMakeLists.txt` to match your path).
4. Open `android/` in Android Studio.
5. Sync Gradle. First build may take a while.
6. Run on a device, accept camera permission.

## Troubleshooting
- If OpenCV symbols not found: check `CMakeLists.txt` `find_library` and `target_link_libraries` paths.
- If camera is black: ensure device permission granted and lighting ok.
- If ABI mismatch: align `abiFilters` with device `arm64-v8a` (recommended).
