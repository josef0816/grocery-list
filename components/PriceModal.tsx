import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type PriceModalProps = {
  visible: boolean;
  onClose: () => void;
  itemName: string;
  price: string;
  onPriceChange: (value: string) => void;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onAddToCart: () => void;
    buttonLabel?: string;
};

export const PriceModal: React.FC<PriceModalProps> = ({
  visible,
  onClose,
  itemName,
  price,
  onPriceChange,
  quantity,
  onIncrease,
  onDecrease,
  onAddToCart,
    buttonLabel = 'Add to cart',
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <View style={styles.modalContainer}>
        <Text style={styles.title}>{itemName}</Text>
        <View style={styles.row}>
          <View style={styles.inputWrapper}>
            <Text style={styles.currency}>₱</Text>
            <TextInput
              style={styles.input}
              placeholder="100"
              value={price}
              onChangeText={text => {
                // Allow only numbers and decimal point
                const numeric = text.replace(/[^0-9.]/g, '');
                // Prevent multiple decimals
                const valid = numeric.split('.').length > 2 ? numeric.replace(/\.+$/, '') : numeric;
                onPriceChange(valid);
              }}
              keyboardType="decimal-pad"
              placeholderTextColor="#888"
            />
          </View>
          <View style={styles.qtyWrapper}>
            <TouchableOpacity style={styles.qtyBtn} onPress={onDecrease}>
              <Ionicons name="remove" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}x</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={onIncrease}>
              <Ionicons name="add" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
          <TouchableOpacity style={styles.button} onPress={onAddToCart}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
              <Text style={styles.buttonText}>{buttonLabel}</Text>
            {price && quantity ? (
              <Text style={[styles.buttonText, { marginLeft: 8 }]}>₱{Number(price) * quantity}</Text>
            ) : null}
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Ionicons name="close" size={24} color="#222" />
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
    width: 364,
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    alignItems: 'stretch',
    position: 'relative',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    flex: 1,
    marginRight: 16,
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
  qtyWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    backgroundColor: '#22c55e',
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 16,
    color: '#222',
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
  button: {
    backgroundColor: '#22c55e',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  closeBtn: {
    position: 'absolute',
    top: 24,
    right: 24,
  },
});
