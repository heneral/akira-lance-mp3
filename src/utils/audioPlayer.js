import { Audio } from 'expo-av';

class AudioPlayer {
  constructor() {
    this.sound = null;
    this.isPlaying = false;
    this.currentTrack = null;
  }

  async initialize() {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.error('Error initializing audio:', error);
    }
  }

  async loadTrack(uri) {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: false },
        this.onPlaybackStatusUpdate
      );

      this.sound = sound;
      this.currentTrack = uri;
    } catch (error) {
      console.error('Error loading track:', error);
      throw error;
    }
  }

  async play() {
    try {
      if (this.sound) {
        await this.sound.playAsync();
        this.isPlaying = true;
      }
    } catch (error) {
      console.error('Error playing:', error);
    }
  }

  async pause() {
    try {
      if (this.sound) {
        await this.sound.pauseAsync();
        this.isPlaying = false;
      }
    } catch (error) {
      console.error('Error pausing:', error);
    }
  }

  async stop() {
    try {
      if (this.sound) {
        await this.sound.stopAsync();
        await this.sound.setPositionAsync(0);
        this.isPlaying = false;
      }
    } catch (error) {
      console.error('Error stopping:', error);
    }
  }

  async seekTo(position) {
    try {
      if (this.sound) {
        await this.sound.setPositionAsync(position);
      }
    } catch (error) {
      console.error('Error seeking:', error);
    }
  }

  async setVolume(volume) {
    try {
      if (this.sound) {
        await this.sound.setVolumeAsync(volume);
      }
    } catch (error) {
      console.error('Error setting volume:', error);
    }
  }

  onPlaybackStatusUpdate = (status) => {
    if (status.isLoaded) {
      this.isPlaying = status.isPlaying;
    }
  };

  async getStatus() {
    if (this.sound) {
      return await this.sound.getStatusAsync();
    }
    return null;
  }

  async cleanup() {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
        this.currentTrack = null;
        this.isPlaying = false;
      }
    } catch (error) {
      console.error('Error cleaning up:', error);
    }
  }
}

export default new AudioPlayer();
