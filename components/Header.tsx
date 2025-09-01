import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type HeaderProps = {
  onSettingsPress: () => void;
};

export const Header: React.FC<HeaderProps> = ({ onSettingsPress }) => (
  <View style={styles.header}>
    <Text style={styles.logoText}>
      <Text style={styles.logoBold}>GROCERY </Text>
      <Text style={styles.logoHighlight}>CHECKLIST</Text>
    </Text>
    <TouchableOpacity onPress={onSettingsPress}>
      <Ionicons name="settings-outline" size={24} color="#222" style={styles.settingsIcon} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginHorizontal: 24,
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoBold: {
    color: '#222',
    fontWeight: 'bold',
  },
  logoHighlight: {
    color: '#22c55e',
    fontWeight: 'bold',
  },
  settingsIcon: {
    marginLeft: 8,
  },
});
