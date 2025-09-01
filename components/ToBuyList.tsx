import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type ToBuyListProps = {
  items: string[];
  onClear: () => void;
  onItemPress: (item: string) => void;
  onItemLongPress: (item: string) => void;
};

export const ToBuyList: React.FC<ToBuyListProps> = ({ items, onClear, onItemPress, onItemLongPress }) => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>All ({items.length})</Text>
      <TouchableOpacity onPress={onClear}>
        <Text style={styles.clearText}>Clear list</Text>
      </TouchableOpacity>
    </View>
    <FlatList
      data={items}
      keyExtractor={(item, idx) => item + idx}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onItemPress(item)}
          onLongPress={() => onItemLongPress(item)}
        >
          <Text style={styles.itemText}>{item}</Text>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>
      )}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
  clearText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 80,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
});
