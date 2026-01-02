import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Slider } from '@react-native-community/slider';
import { useMusicContext } from '../context/MusicContext';
import { formatTime } from '../utils/helpers';
import audioPlayer from '../utils/audioPlayer';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const PlayerScreen = ({ navigation }) => {
  const { currentSong, isPlaying, pauseSong, resumeSong, stopSong, musicLibrary, playSong } = useMusicContext();
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [volume, setVolume] = useState(1);
  const [showQueue, setShowQueue] = useState(false);
  const scaleAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    const interval = setInterval(async () => {
      const status = await audioPlayer.getStatus();
      if (status && status.isLoaded) {
        setPosition(status.positionMillis);
        setDuration(status.durationMillis || 0);
        
        // Auto next song when finished
        if (status.didJustFinish) {
          handleNextSong();
        }
      }
  const handlePlayPause = async () => {
    if (isPlaying) {
      await pauseSong();
    } else {
      await resumeSong();
    }
  };

  const handleSeek = async (value) => {
    await audioPlayer.seekTo(value);
  };

  const handleNextSong = async () => {
    if (!musicLibrary.length) return;
    
    const currentIndex = musicLibrary.findIndex(song => song.id === currentSong?.id);
    let nextIndex;
    
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * musicLibrary.length);
    } else {
      nextIndex = (currentIndex + 1) % musicLibrary.length;
    }
    
    await playSong(musicLibrary[nextIndex]);
  };

  const handlePreviousSong = async () => {
    if (!musicLibrary.length) return;
    
    const currentIndex = musicLibrary.findIndex(song => song.id === currentSong?.id);
    const prevIndex = currentIndex <= 0 ? musicLibrary.length - 1 : currentIndex - 1;
    
    await playSong(musicLibrary[prevIndex]);
  };

  const handleVolumeChange = async (value) => {
    setVolume(value);
    await audioPlayer.setVolume(value);
  };

  if (!currentSong) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-down" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.emptyContainer}>
          <Ionicons name="musical-notes-outline" size={80} color="#555" />
          <Text style={styles.emptyText}>No song playing</Text>
          <Text style={styles.emptySubtext}>Select a song from your library</Text>
        </View>
      </SafeAreaView>
    ); edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Ionicons name="chevron-down" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerText}>Now Playing</Text>
          <Text style={styles.headerSubtext}>from Library</Text>
        </View>
        <TouchableOpacity style={styles.headerButton} onPress={() => setShowQueue(!showQueue)}>
          <Ionicons name="list" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Artwork with gradient background */}
        <View style={styles.artworkContainer}>
          <Animated.View style={[styles.artwork, { transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.artworkInner}>
              <Ionicons name="musical-notes" size={100} color="#fff" />
            </View>
          </Animated.View>
          
          {/* Decorative sound waves */}
          {isPlaying && (
            <View style={styles.soundWaves}>
              <View style={[styles.wave, styles.wave1]} />
              <View style={[styles.wave, styles.wave2]} />
              <View style={[styles.wave, styles.wave3]} />
              <View style={[styles.wave, styles.wave4]} />
            </View>
          )}
        </View>

        {/* Song Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {currentSong.name}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {currentSong.artist || 'Unknown Artist'}
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={duration}
            value={position}
            onSlidingComplete={handleSeek}
            minimumTrackTintColor="#1DB954"
            maximumTrackTintColor="#4a4a4a"
            thumbTintColor="#fff"
          />
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(position)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>

        {/* Main Controls */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={() => setShuffle(!shuffle)}
          >
            <Ionicons 
              name="shuffle" 
              size={24} 
              color={shuffle ? "#1DB954" : "#b3b3b3"} 
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.controlButton}
            onPress={handlePreviousSong}
          >
            <Ionicons name="play-skip-back" size={32} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity onPress={handlePlayPause} style={styles.playButton}>
            <Ionicons 
              name={isPlaying ? 'pause' : 'play'} 
              size={32} 
              color="#000" 
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.controlButton}
            onPress={handleNextSong}
          >
            <Ionicons name="play-skip-forward" size={32} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.controlButton}
            onPress={() => setRepeat(!repeat)}
          >
            <Ionicons 
              name={repeat ? "repeat" : "repeat"} 
              size={24} 
              color={repeat ? "#1DB954" : "#b3b3b3"} 
            />
          </TouchableOpacity>
        </View>

        {/* Volume Control */}
        <View style={styles.volumeContainer}>
          <Ionicons name="volume-low" size={20} color="#b3b3b3" />
          <Slider
            style={styles.volumeSlider}
            minimumValue={0}
            maximumValue={1}
            value={volume}
            onValueChange={handleVolumeChange}
            minimumTrackTintColor="#fff"
            maximumTrackTintColor="#4a4a4a"
            thumbTintColor="#fff"
          />
          <Ionicons name="volume-high" size={20} color="#b3b3b3" />
        </View>

        {/* Additional Controls */}
        <View style={styles.additionalControls}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="heart-outline" size={24} color="#b3b3b3" />
          </TouchableOpacity>
          <TouchableOpacity onPress={stopSong} style={styles.iconButton}>
            <Ionicons name="stop-circle-outline" size={24} color="#b3b3b3" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="share-outline" size={24} color="#b3b3b3" />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </Scroll  value={position}
          onSlidingComplete={handleSeek}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#3a3a3a"
          thumbTintColor="#1DB954"
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity style={styles.controlButton}>
          <Ionicons name="play-skip-back" size={32} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePlayPause} style={styles.playButton}>
          <Ionicons name={isPlaying ? 'pause' : 'play'} size={36} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <Ionicons name="play-skip-forward" size={32} color="#999" />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomControls}>
        <TouchableOpacity onPress={stopSong} style={styles.stopButton}>
          <Ionicons name="stop" size={24} color="#fff" />
          <Text style={styles.stopText}>Stop</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  headerSubtext: {
    color: '#b3b3b3',
    fontSize: 10,
    marginTop: 2,
  },
  artworkContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  artwork: {
    width: width - 80,
    height: width - 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 20,
  },
  artworkInner: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    backgroundColor: 'linear-gradient(135deg, #1DB954 0%, #191414 100%)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  soundWaves: {
    position: 'absolute',
    bottom: -20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  wave: {
    width: 3,
    backgroundColor: '#1DB954',
    marginHorizontal: 2,
    borderRadius: 2,
    opacity: 0.6,
  },
  wave1: { height: 30 },
  wave2: { height: 45 },
  wave3: { height: 35 },
  wave4: { height: 40 },
  infoContainer: {
    paddingHorizontal: 12,
    marginBottom: 32,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 32,
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  progressContainer: {
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginTop: -8,
  },
  timeText: {
    color: '#b3b3b3',
    fontSize: 11,
    fontWeight: '500',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  controlButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1DB954',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  volumeSlider: {
    flex: 1,
    marginHorizontal: 12,
  },
  additionalControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginTop: 20,
  },
  emptySubtext: {
    color: '#b3b3b3',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default PlayerScreen;
