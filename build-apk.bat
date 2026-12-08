@echo off
title Seon Study Room - Android APK Builder
cd /d "%~dp0"

echo =========================================================
echo    Seon Study Room - Native Mobile APK Builder
echo =========================================================
echo.

echo [1/3] Bundling mobile web assets into www/...
node scripts/prepare-mobile.js
if errorlevel 1 (
    echo [ERROR] Failed to prepare mobile assets.
    pause
    exit /b 1
)

echo.
echo [2/3] Synchronizing with Native Android Capacitor project...
call npx cap sync android
if errorlevel 1 (
    echo [ERROR] Failed to sync Capacitor android project.
    pause
    exit /b 1
)

echo.
echo [3/3] Compiling native Android APK via Gradle...
cd android
call gradlew.bat assembleDebug
cd ..

if exist "android\app\build\outputs\apk\debug\app-debug.apk" (
    echo.
    echo =========================================================
    echo  [SUCCESS] Mobile APK Built Successfully!
    echo.
    echo  APK File:
    echo  %~dp0android\app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo  Copy this .apk file to your phone and tap to install!
    echo =========================================================
) else (
    echo.
    echo [INFO] Gradle finished. If an Android SDK location error was reported,
    echo simply open the "android" folder in Android Studio and click
    echo "Build -> Build Bundle(s) / APK(s) -> Build APK(s)".
)

echo.
pause

