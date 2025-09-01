import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type ToPayListItem = {
  name: string;
  price: number;
  quantity: number;
};

export type ToPayListProps = {
  items: ToPayListItem[];
  onClear: () => void;
  onEdit: (item: ToPayListItem) => void;
  onItemLongPress: (item: ToPayListItem) => void;
};

export const ToPayList: React.FC<ToPayListProps> = ({ items, onClear, onEdit, onItemLongPress }) => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.title}>All ({items.length})</Text>
      <TouchableOpacity onPress={onClear}>
        <Text style={styles.clearText}>Clear list</Text>
      </TouchableOpacity>
    </View>
    <FlatList
      data={items}
      keyExtractor={(item, idx) => item.name + idx}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.itemRow}
          onPress={() => onEdit(item)}
          onLongPress={() => onItemLongPress(item)}
        >
          <Text style={styles.itemText}>{item.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceText}>₱{item.price * item.quantity}</Text>
            <Ionicons name="pencil-outline" size={18} color="#888" style={{ marginLeft: 8 }} />
          </View>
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
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 16,
    color: '#222',
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 16,
    color: '#222',
    fontWeight: 'bold',
  },
});
