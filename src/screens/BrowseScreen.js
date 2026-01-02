import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMusicContext } from '../context/MusicContext';
import musicApi from '../services/musicApi';
import MiniPlayer from '../components/MiniPlayer';

const BrowseScreen = ({ navigation }) => {
  const { playSong, currentSong, addSongToLibrary } = useMusicContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [trending, setTrending] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('trending');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [trendingData, recommendationsData] = await Promise.all([
        musicApi.getTrending('all', 30),
        musicApi.getRecommendations('pop', 30),
      ]);
      setTrending(trendingData);
      setRecommendations(recommendationsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const results = await musicApi.searchSongs(searchQuery, 50);
      setSearchResults(results);
      setSelectedCategory('search');
    } catch (error) {
      console.error('Error searching:', error);
    }
    setLoading(false);
  };

  const handleSongPress = async (song) => {
    await playSong(song);
  };

  const handleAddToLibrary = async (song) => {
    await addSongToLibrary(song);
  };

  const renderSongItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.songItem} 
      onPress={() => handleSongPress(item)}
    >
      <Image 
        source={{ uri: item.artwork || 'https://via.placeholder.com/56' }} 
        style={styles.artwork}
      />
      <View style={styles.songInfo}>
        <Text style={styles.songTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.songArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => handleAddToLibrary(item)}
      >
        <Ionicons name="add-circle-outline" size={24} color="#1DB954" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const categories = [
    { id: 'trending', label: 'Trending', icon: 'trending-up' },
    { id: 'recommendations', label: 'For You', icon: 'sparkles' },
    { id: 'search', label: 'Search', icon: 'search' },
  ];

  const getCurrentData = () => {
    switch (selectedCategory) {
      case 'trending':
        return trending;
      case 'recommendations':
        return recommendations;
      case 'search':
        return searchResults;
      default:
        return trending;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#b3b3b3" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search songs, artists..."
          placeholderTextColor="#b3b3b3"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#b3b3b3" />
          </TouchableOpacity>
        )}
      </View>

      {/* Category Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryTab,
              selectedCategory === cat.id && styles.categoryTabActive,
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Ionicons 
              name={cat.icon} 
              size={18} 
              color={selectedCategory === cat.id ? '#000' : '#b3b3b3'} 
            />
            <Text
              style={[
                styles.categoryLabel,
                selectedCategory === cat.id && styles.categoryLabelActive,
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1DB954" />
          <Text style={styles.loadingText}>Loading music...</Text>
        </View>
      ) : (
        <FlatList
          data={getCurrentData()}
          renderItem={renderSongItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="musical-notes-outline" size={64} color="#555" />
              <Text style={styles.emptyText}>
                {selectedCategory === 'search'
                  ? 'Search for your favorite songs'
                  : 'No music found'}
              </Text>
            </View>
          }
        />
      )}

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
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#282828',
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    borderRadius: 8,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#282828',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  categoryTabActive: {
    backgroundColor: '#1DB954',
  },
  categoryLabel: {
    color: '#b3b3b3',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  categoryLabelActive: {
    color: '#000',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 4,
  },
  artwork: {
    width: 56,
    height: 56,
    borderRadius: 6,
    backgroundColor: '#282828',
  },
  songInfo: {
    flex: 1,
    marginLeft: 12,
  },
  songTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  songArtist: {
    color: '#b3b3b3',
    fontSize: 13,
    fontWeight: '500',
  },
  addButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#b3b3b3',
    fontSize: 14,
    marginTop: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    color: '#b3b3b3',
    fontSize: 15,
    marginTop: 20,
    textAlign: 'center',
  },
});

export default BrowseScreen;
