import React, { createContext, useState, useContext, useEffect } from 'react';
import { storage } from '../utils/storage';
import audioPlayer from '../utils/audioPlayer';
import { generateId } from '../utils/helpers';

const MusicContext = createContext();

export const useMusicContext = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusicContext must be used within MusicProvider');
  }
  return context;
};

export const MusicProvider = ({ children }) => {
  const [musicLibrary, setMusicLibrary] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackStatus, setPlaybackStatus] = useState(null);

  useEffect(() => {
    loadData();
    audioPlayer.initialize();
  }, []);

  const loadData = async () => {
    const library = await storage.getMusicLibrary();
    const savedPlaylists = await storage.getPlaylists();
    const savedSong = await storage.getCurrentSong();

    setMusicLibrary(library);
    setPlaylists(savedPlaylists);
    if (savedSong) {
      setCurrentSong(savedSong);
    }
  };

  const addSongToLibrary = async (song) => {
    const newSong = {
      id: generateId(),
      ...song,
      addedAt: new Date().toISOString(),
    };

    const updatedLibrary = [...musicLibrary, newSong];
    setMusicLibrary(updatedLibrary);
    await storage.saveMusicLibrary(updatedLibrary);
    return newSong;
  };

  const removeSongFromLibrary = async (songId) => {
    const updatedLibrary = musicLibrary.filter((song) => song.id !== songId);
    setMusicLibrary(updatedLibrary);
    await storage.saveMusicLibrary(updatedLibrary);
  };

  const createPlaylist = async (name) => {
    const newPlaylist = {
      id: generateId(),
      name,
      songs: [],
      createdAt: new Date().toISOString(),
    };

    const updatedPlaylists = [...playlists, newPlaylist];
    setPlaylists(updatedPlaylists);
    await storage.savePlaylists(updatedPlaylists);
    return newPlaylist;
  };

  const deletePlaylist = async (playlistId) => {
    const updatedPlaylists = playlists.filter((p) => p.id !== playlistId);
    setPlaylists(updatedPlaylists);
    await storage.savePlaylists(updatedPlaylists);
  };

  const addSongToPlaylist = async (playlistId, song) => {
    const updatedPlaylists = playlists.map((playlist) => {
      if (playlist.id === playlistId) {
        return {
          ...playlist,
          songs: [...playlist.songs, song],
        };
      }
      return playlist;
    });

    setPlaylists(updatedPlaylists);
    await storage.savePlaylists(updatedPlaylists);
  };

  const removeSongFromPlaylist = async (playlistId, songId) => {
    const updatedPlaylists = playlists.map((playlist) => {
      if (playlist.id === playlistId) {
        return {
          ...playlist,
          songs: playlist.songs.filter((s) => s.id !== songId),
        };
      }
      return playlist;
    });

    setPlaylists(updatedPlaylists);
    await storage.savePlaylists(updatedPlaylists);
  };

  const playSong = async (song) => {
    try {
      await audioPlayer.loadTrack(song.uri);
      await audioPlayer.play();
      setCurrentSong(song);
      setIsPlaying(true);
      await storage.saveCurrentSong(song);
    } catch (error) {
      console.error('Error playing song:', error);
    }
  };

  const pauseSong = async () => {
    await audioPlayer.pause();
    setIsPlaying(false);
  };

  const resumeSong = async () => {
    await audioPlayer.play();
    setIsPlaying(true);
  };

  const stopSong = async () => {
    await audioPlayer.stop();
    setIsPlaying(false);
  };

  const value = {
    musicLibrary,
    playlists,
    currentSong,
    isPlaying,
    playbackStatus,
    addSongToLibrary,
    removeSongFromLibrary,
    createPlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist,
    playSong,
    pauseSong,
    resumeSong,
    stopSong,
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
};
