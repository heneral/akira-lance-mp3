# Setup Guide - Akira Lance MP3 Player

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

or if you prefer yarn:

```bash
yarn install
```

### 2. Start Development Server

```bash
npm start
```

This will open the Expo DevTools in your browser.

### 3. Run on Android

**Option A: Physical Android Device**
1. Install Expo Go app from Google Play Store
2. Scan the QR code shown in the terminal or browser
3. The app will load on your device

**Option B: Android Emulator**
```bash
npm run android
```

Make sure you have Android Studio installed with an Android Virtual Device (AVD) configured.

## Environment Setup

### Required Software

1. **Node.js** (v14 or higher)
   - Download from https://nodejs.org/

2. **Expo CLI** (optional, but recommended)
   ```bash
   npm install -g expo-cli
   ```

3. **Android Studio** (for emulator)
   - Download from https://developer.android.com/studio
   - Install Android SDK
   - Create an Android Virtual Device (AVD)

### Android Device Setup

1. Enable Developer Options on your Android device:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   
2. Enable USB Debugging:
   - Go to Settings → Developer Options
   - Enable "USB Debugging"

3. Install Expo Go:
   - Download from Google Play Store
   - Open the app and scan the QR code from your development server

## Common Issues & Solutions

### Issue: "Unable to resolve module"
**Solution:** 
```bash
npm install
npm start -- --reset-cache
```

### Issue: "Module not found: @react-native-community/slider"
**Solution:**
```bash
npm install @react-native-community/slider
```

### Issue: "Android build failed"
**Solution:**
1. Make sure Android Studio is installed
2. Set ANDROID_HOME environment variable
3. Run: `expo doctor` to check for issues

### Issue: "Cannot find audio files"
**Solution:**
- Make sure you're selecting MP3 files from your device
- Check that storage permissions are granted
- Try using Expo Go on a physical device (emulator may have limited file access)

## Development Tips

### Hot Reloading
- Shake your device or press `Cmd+D` (iOS) / `Cmd+M` (Android) to open developer menu
- Enable "Fast Refresh" for automatic reloading

### Debugging
- Use `console.log()` for simple debugging
- Access logs in terminal or Expo DevTools
- Use React Native Debugger for advanced debugging

### Testing on Device
- Physical Android device recommended for testing audio features
- Emulators may have limited audio capabilities

## Building for Production

### Create APK

1. Configure app.json with your app details
2. Build APK:
```bash
expo build:android -t apk
```

3. Wait for build to complete
4. Download APK from provided link

### Create App Bundle (for Play Store)

```bash
expo build:android -t app-bundle
```

## Project Structure Overview

```
src/
├── components/       # Reusable UI components
├── context/         # State management with React Context
├── navigation/      # Navigation configuration
├── screens/         # App screens
└── utils/          # Helper functions and utilities
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Start development server
3. ✅ Run on Android device/emulator
4. 📱 Add some MP3 files to test
5. 🎵 Create playlists
6. 🎨 Customize the app (optional)
7. 📦 Build for production (when ready)

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo AV Documentation](https://docs.expo.dev/versions/latest/sdk/av/)

## Support

For issues and questions:
- Check the troubleshooting section above
- Review Expo documentation
- Check React Native community forums

Happy coding! 🎵
