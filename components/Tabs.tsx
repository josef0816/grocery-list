import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export type TabsProps = {
  activeTab: 'buy' | 'pay';
  onTabChange: (tab: 'buy' | 'pay') => void;
};

export const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange }) => (
  <View style={styles.tabs}>
    <TouchableOpacity
      style={[styles.tab, activeTab === 'buy' ? styles.tabActive : styles.tabInactive]}
      onPress={() => onTabChange('buy')}
    >
      <Text style={activeTab === 'buy' ? styles.tabActiveText : styles.tabInactiveText}>To buy</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.tab, activeTab === 'pay' ? styles.tabActive : styles.tabInactive]}
      onPress={() => onTabChange('pay')}
    >
      <Text style={activeTab === 'pay' ? styles.tabActiveText : styles.tabInactiveText}>To pay</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginHorizontal: 24,
    gap: 12, // Use gap for spacing between tabs
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 0,
    borderRadius: 24,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#22c55e',
  },
  tabInactive: {
    backgroundColor: '#e5e7eb',
  },
  tabActiveText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tabInactiveText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
