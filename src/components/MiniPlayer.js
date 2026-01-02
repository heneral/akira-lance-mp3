import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Slider } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMusicContext } from '../context/MusicContext';
import { formatTime } from '../utils/helpers';
import audioPlayer from '../utils/audioPlayer';

const MiniPlayer = ({ onPress }) => {
  const { currentSong, isPlaying, pauseSong, resumeSong, stopSong } = useMusicContext();
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const interval = setInterval(async () => {
      const status = await audioPlayer.getStatus();
      if (status && status.isLoaded) {
        setPosition(status.positionMillis);
        setDuration(status.durationMillis || 0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!currentSong) {
    return null;
  }

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pauseSong();
    } else {
      await resumeSong();
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.content}>
        <View style={styles.songInfo}>
          <View style={styles.iconContainer}>
            <Ionicons name="musical-notes" size={22} color="#000" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {currentSong.name}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {currentSong.artist || 'Unknown Artist'}
            </Text>
          </View>
        </View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={handlePlayPause} style={styles.playButton}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity onPress={stopSong} style={styles.stopButton}>
            <Ionicons name="close" size={24} color="#b3b3b3" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${(position / duration) * 100}%` }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#282828',
    borderTopWidth: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    paddingHorizontal: 12,
  },
  songInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 6,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 11,
    fontWeight: '500',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  stopButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBar: {
    height: 3,
    backgroundColor: '#181818',
  },
  progress: {
    height: '100%',
    backgroundColor: '#1DB954',
  },
});

export default MiniPlayer;
