import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SongItem = ({ song, onPress, onOptions }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(song)}>
      <View style={styles.iconContainer}>
        <Ionicons name="musical-notes" size={24} color="#fff" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {song.name}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.artist || 'Unknown Artist'}
        </Text>
      </View>
      {onOptions && (
        <TouchableOpacity onPress={() => onOptions(song)} style={styles.optionsButton}>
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
    width: 56,
    height: 56,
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
    fontWeight: '600',
    marginBottom: 4,
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 13,
    fontWeight: '500',
  },
  optionsButton: {
    padding: 8,
  },
});

export default SongItem;
