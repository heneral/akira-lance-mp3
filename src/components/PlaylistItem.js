import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PlaylistItem = ({ playlist, onPress, onOptions }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(playlist)}>
      <View style={styles.iconContainer}>
        <Ionicons name="list" size={28} color="#fff" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {playlist.name}
        </Text>
        <Text style={styles.subtitle}>
          {playlist.songs.length} {playlist.songs.length === 1 ? 'song' : 'songs'}
        </Text>
      </View>
      {onOptions && (
        <TouchableOpacity onPress={() => onOptions(playlist)} style={styles.optionsButton}>
          <Ionicons name="ellipsis-vertical" size={20} color="#999" />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 4,
    borderRadius: 6,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 6,
    backgroundColor: '#282828',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#b3b3b3',
    fontSize: 13,
    fontWeight: '500',
  },
  optionsButton: {
    padding: 8,
  },
});

export default PlaylistItem;
