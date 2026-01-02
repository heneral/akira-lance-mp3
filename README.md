# Akira Lance MP3 Player

An Android-only music application built with React Native and Expo that allows users to play MP3 audio files, manage playlists, and enjoy offline music playback.

## 🎵 Features

- **MP3 Audio Playback**: Play your favorite MP3 files with full playback controls
- **Playlist Management**: Create and organize custom playlists
- **Offline Support**: Access your music library without internet connection
- **Simple Interface**: Clean, intuitive design focused on core music player features
- **Local Storage**: All data stored locally using AsyncStorage
- **Full Playback Controls**: Play, pause, stop, and seek functionality

## 🛠️ Technologies Used

- **React Native**: Cross-platform mobile development framework
- **Expo**: Development platform for React Native
- **Expo AV**: Audio/video playback library
- **Expo Document Picker**: File selection for adding music
- **AsyncStorage**: Local data persistence
- **React Navigation**: Navigation between screens
- **Expo Vector Icons**: Icon library

## 📱 Platform Support

- ✅ **Android**: Fully supported
- ❌ **iOS**: Not supported

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Android device or Android emulator

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/akira-lance-mp3.git
cd akira-lance-mp3
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on Android:
```bash
npm run android
```

Or scan the QR code with the Expo Go app on your Android device.

## 📂 Project Structure

```
akira-lance-mp3/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── SongItem.js
│   │   ├── PlaylistItem.js
│   │   └── MiniPlayer.js
│   ├── context/          # React Context for state management
│   │   └── MusicContext.js
│   ├── navigation/       # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/          # App screens
│   │   ├── HomeScreen.js
│   │   ├── PlaylistsScreen.js
│   │   ├── PlaylistDetailScreen.js
│   │   └── PlayerScreen.js
│   └── utils/            # Utility functions
│       ├── audioPlayer.js
│       ├── storage.js
│       └── helpers.js
├── assets/               # Images and assets
├── App.js               # Main app component
├── app.json             # Expo configuration
├── package.json         # Dependencies
└── README.md
```

## 🎮 Usage

### Adding Music

1. Open the app
2. Tap the **+** button on the Home screen
3. Select an MP3 file from your device
4. The song will be added to your library

### Creating Playlists

1. Navigate to the **Playlists** tab
2. Tap the **+** button
3. Enter a playlist name
4. Add songs from your library

### Playing Music

1. Tap on any song in your library or playlist
2. Use the player controls:
   - **Play/Pause**: Control playback
   - **Stop**: Stop and reset playback
   - **Seek**: Drag the progress bar to jump to any position

## 📋 Features Breakdown

### Home Screen
- Display all songs in your library
- Search functionality
- Quick access to add new songs
- Mini player for current track

### Playlists Screen
- View all playlists
- Create new playlists
- Delete playlists
- See song count for each playlist

### Playlist Detail Screen
- View songs in a playlist
- Add songs to playlist
- Remove songs from playlist
- Play songs from playlist

### Player Screen
- Full-screen player interface
- Album artwork placeholder
- Playback controls (play, pause, stop)
- Progress bar with seek functionality
- Time display (current/total)

## 🔧 Configuration

The app is configured for Android-only in [app.json](app.json):

```json
{
  "expo": {
    "platforms": ["android"],
    "android": {
      "permissions": [
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    }
  }
}
```

## 🎨 Design

The app features a dark theme with:
- Primary color: #1DB954 (Spotify green)
- Background: #1a1a1a
- Cards: #2a2a2a
- Text: White and gray tones

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Richard Sawanaka**
- Email: richardsawanaka@gmail.com
- GitHub: [@richardsawanaka](https://github.com/richardsawanaka)

## 🙏 Acknowledgments

- React Native community
- Expo team
- All contributors and users

---

Made with ❤️ for music lovers
