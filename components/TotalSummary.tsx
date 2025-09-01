import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type TotalSummaryProps = {
  total: number;
  count: number;
  budget?: number;
};

export const TotalSummary: React.FC<TotalSummaryProps> = ({ total, count, budget }) => {
  const overBudget = budget && budget > 0 && total > budget;
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Your total</Text>
        <Text style={styles.count}>{count} item/s</Text>
      </View>
      <Text style={[styles.total, overBudget ? styles.totalOver : styles.totalGreen]}>
        ₱{total.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  label: {
    fontSize: 16,
    color: '#222',
  },
  count: {
    fontSize: 16,
    color: '#888',
  },
  total: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  totalGreen: {
    color: '#22c55e',
  },
  totalOver: {
    color: '#ef4444',
  },
});
