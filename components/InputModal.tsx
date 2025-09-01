import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type InputModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (value: string) => void;
  value: string;
  onChangeText: (text: string) => void;
};

export const InputModal: React.FC<InputModalProps> = ({ visible, onClose, onSubmit, value, onChangeText }) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Add an item to your list</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#222" />
          </TouchableOpacity>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Type anything..."
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.button} onPress={() => onSubmit(value)}>
          <Text style={styles.buttonText}>List down</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 364,
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  input: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 16,
    color: '#222',
  },
  button: {
    backgroundColor: '#22c55e',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
