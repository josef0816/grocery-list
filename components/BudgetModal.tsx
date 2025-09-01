import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type BudgetModalProps = {
  visible: boolean;
  value: string;
  onChangeText: (text: string) => void;
  onClose: () => void;
  onSetBudget: () => void;
};

export const BudgetModal: React.FC<BudgetModalProps> = ({ visible, value, onChangeText, onClose, onSetBudget }) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Set your budget</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#222" />
          </TouchableOpacity>
        </View>
        <View style={styles.inputWrapper}>
          <Text style={styles.currency}>₱</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            value={value}
            onChangeText={text => {
              // Allow only numbers and decimal point
              const numeric = text.replace(/[^0-9.]/g, '');
              // Prevent multiple decimals
              const valid = numeric.split('.').length > 2 ? numeric.replace(/\.+$/, '') : numeric;
              onChangeText(valid);
            }}
            keyboardType="decimal-pad"
            placeholderTextColor="#888"
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={onSetBudget}>
          <Text style={styles.buttonText}>Set budget</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 320,
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    width: '100%',
    marginBottom: 16,
  },
  currency: {
    fontSize: 16,
    color: '#888',
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  button: {
    backgroundColor: '#22c55e',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
