// Music API Service using iTunes Search API
const ITUNES_API_BASE = 'https://itunes.apple.com/search';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

let searchCache = {};

export const musicApi = {
  // Search for songs
  async searchSongs(query, limit = 50) {
    try {
      const cacheKey = `search_${query}_${limit}`;
      
      // Check cache
      if (searchCache[cacheKey] && Date.now() - searchCache[cacheKey].timestamp < CACHE_DURATION) {
        return searchCache[cacheKey].data;
      }

      const response = await fetch(
        `${ITUNES_API_BASE}?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`
      );
      
      const data = await response.json();
      
      const songs = data.results.map(track => ({
        id: `itunes_${track.trackId}`,
        name: track.trackName,
        artist: track.artistName,
        album: track.collectionName,
        uri: track.previewUrl, // 30-second preview
        artwork: track.artworkUrl100?.replace('100x100', '600x600'),
        duration: track.trackTimeMillis,
        releaseDate: track.releaseDate,
        genre: track.primaryGenreName,
        source: 'itunes',
      }));

      // Cache results
      searchCache[cacheKey] = {
        data: songs,
        timestamp: Date.now(),
      };

      return songs;
    } catch (error) {
      console.error('Error searching songs:', error);
      throw error;
    }
  },

  // Search for artists
  async searchArtists(query, limit = 25) {
    try {
      const response = await fetch(
        `${ITUNES_API_BASE}?term=${encodeURIComponent(query)}&media=music&entity=musicArtist&limit=${limit}`
      );
      
      const data = await response.json();
      
      return data.results.map(artist => ({
        id: artist.artistId,
        name: artist.artistName,
        genre: artist.primaryGenreName,
        link: artist.artistLinkUrl,
      }));
    } catch (error) {
      console.error('Error searching artists:', error);
      throw error;
    }
  },

  // Get top songs (trending)
  async getTrending(genre = 'all', limit = 50) {
    try {
      const queries = [
        'top hits 2024',
        'popular music',
        'trending songs',
        'new releases',
      ];
      
      const randomQuery = queries[Math.floor(Math.random() * queries.length)];
      return await this.searchSongs(randomQuery, limit);
    } catch (error) {
      console.error('Error getting trending:', error);
      throw error;
    }
  },

  // Get songs by genre
  async getSongsByGenre(genre, limit = 50) {
    try {
      return await this.searchSongs(genre, limit);
    } catch (error) {
      console.error('Error getting songs by genre:', error);
      throw error;
    }
  },

  // Get artist's top songs
  async getArtistSongs(artistName, limit = 25) {
    try {
      return await this.searchSongs(artistName, limit);
    } catch (error) {
      console.error('Error getting artist songs:', error);
      throw error;
    }
  },

  // Get recommendations based on genre
  async getRecommendations(genre = 'pop', limit = 30) {
    try {
      const genres = ['pop', 'rock', 'hip hop', 'electronic', 'jazz', 'classical'];
      const selectedGenre = genre || genres[Math.floor(Math.random() * genres.length)];
      return await this.searchSongs(`${selectedGenre} music`, limit);
    } catch (error) {
      console.error('Error getting recommendations:', error);
      throw error;
    }
  },

  // Clear cache
  clearCache() {
    searchCache = {};
  },
};

export default musicApi;
