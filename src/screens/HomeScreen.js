import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMusicContext } from '../context/MusicContext';
import * as DocumentPicker from 'expo-document-picker';
import SongItem from '../components/SongItem';
import MiniPlayer from '../components/MiniPlayer';
import { getFileName } from '../utils/helpers';

const HomeScreen = ({ navigation }) => {
  const { musicLibrary, addSongToLibrary, playSong, currentSong } = useMusicContext();
  const [searchQuery, setSearchQuery] = useState('');

  const pickAudioFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const song = {
          name: getFileName(file.uri).replace('.mp3', ''),
          uri: file.uri,
          artist: 'Unknown Artist',
        };

        await addSongToLibrary(song);
        Alert.alert('Success', 'Song added to library!');
      }
    } catch (error) {
      console.error('Error picking file:', error);
      Alert.alert('Error', 'Failed to add song');
    }
  };

  const filteredSongs = musicLibrary.filter((song) =>
    song.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSongPress = async (song) => {
    await playSong(song);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Music</Text>
        <TouchableOpacity onPress={pickAudioFile} style={styles.addButton}>
          <Ionicons name="add-circle" size={28} color="#1DB954" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredSongs}
        renderItem={({ item }) => <SongItem song={item} onPress={handleSongPress} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="musical-notes-outline" size={64} color="#555" />
            <Text style={styles.emptyText}>No songs in your library</Text>
            <Text style={styles.emptySubtext}>Tap the + button to add music</Text>
          </View>
        }
      />

      {currentSong && <MiniPlayer onPress={() => navigation.navigate('Player')} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  addButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    margin: 16,
    marginTop: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 12,
  },
  listContainer: {
    padding: 16,
    paddingTop: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptySubtext: {
    color: '#999',
    fontSize: 14,
    marginTop: 8,
  },
});

export default HomeScreen;
