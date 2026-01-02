import AsyncStorage from '@react-native-async-storage/async-storage';

export const storage = {
  // Save playlists
  async savePlaylists(playlists) {
    try {
      await AsyncStorage.setItem('playlists', JSON.stringify(playlists));
    } catch (error) {
      console.error('Error saving playlists:', error);
    }
  },

  // Get playlists
  async getPlaylists() {
    try {
      const playlists = await AsyncStorage.getItem('playlists');
      return playlists ? JSON.parse(playlists) : [];
    } catch (error) {
      console.error('Error getting playlists:', error);
      return [];
    }
  },

  // Save current playing song
  async saveCurrentSong(song) {
    try {
      await AsyncStorage.setItem('currentSong', JSON.stringify(song));
    } catch (error) {
      console.error('Error saving current song:', error);
    }
  },

  // Get current playing song
  async getCurrentSong() {
    try {
      const song = await AsyncStorage.getItem('currentSong');
      return song ? JSON.parse(song) : null;
    } catch (error) {
      console.error('Error getting current song:', error);
      return null;
    }
  },

  // Save music library
  async saveMusicLibrary(library) {
    try {
      await AsyncStorage.setItem('musicLibrary', JSON.stringify(library));
    } catch (error) {
      console.error('Error saving music library:', error);
    }
  },

  // Get music library
  async getMusicLibrary() {
    try {
      const library = await AsyncStorage.getItem('musicLibrary');
      return library ? JSON.parse(library) : [];
    } catch (error) {
      console.error('Error getting music library:', error);
      return [];
    }
  },
};
