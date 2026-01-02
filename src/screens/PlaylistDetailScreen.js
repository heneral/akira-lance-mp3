import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMusicContext } from '../context/MusicContext';
import SongItem from '../components/SongItem';
import MiniPlayer from '../components/MiniPlayer';

const PlaylistDetailScreen = ({ route, navigation }) => {
  const { playlist } = route.params;
  const {
    playlists,
    musicLibrary,
    addSongToPlaylist,
    removeSongFromPlaylist,
    playSong,
    currentSong,
  } = useMusicContext();
  const [modalVisible, setModalVisible] = useState(false);

  const currentPlaylist = playlists.find((p) => p.id === playlist.id);

  const handleSongPress = async (song) => {
    await playSong(song);
  };

  const handleSongOptions = (song) => {
    Alert.alert(
      song.name,
      'Choose an option',
      [
        {
          text: 'Remove from Playlist',
          style: 'destructive',
          onPress: () => removeSongFromPlaylist(playlist.id, song.id),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleAddSong = async (song) => {
    const isAlreadyInPlaylist = currentPlaylist.songs.some((s) => s.id === song.id);
    
    if (isAlreadyInPlaylist) {
      Alert.alert('Info', 'This song is already in the playlist');
      return;
    }

    await addSongToPlaylist(playlist.id, song);
    setModalVisible(false);
    Alert.alert('Success', 'Song added to playlist!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {currentPlaylist?.name}
        </Text>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
          <Ionicons name="add-circle" size={28} color="#1DB954" />
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {currentPlaylist?.songs.length || 0}{' '}
          {currentPlaylist?.songs.length === 1 ? 'song' : 'songs'}
        </Text>
      </View>

      <FlatList
        data={currentPlaylist?.songs || []}
        renderItem={({ item }) => (
          <SongItem song={item} onPress={handleSongPress} onOptions={handleSongOptions} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="musical-notes-outline" size={64} color="#555" />
            <Text style={styles.emptyText}>No songs in this playlist</Text>
            <Text style={styles.emptySubtext}>Tap the + button to add songs</Text>
          </View>
        }
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Songs</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#fff" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={musicLibrary}
              renderItem={({ item }) => (
                <SongItem song={item} onPress={handleAddSong} />
              )}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.modalList}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No songs in your library</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>

      {currentSong && <MiniPlayer onPress={() => navigation.navigate('Player')} />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  addButton: {
    padding: 4,
  },
  infoContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  infoText: {
    color: '#999',
    fontSize: 14,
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
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    marginTop: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalList: {
    padding: 16,
  },
});

export default PlaylistDetailScreen;
