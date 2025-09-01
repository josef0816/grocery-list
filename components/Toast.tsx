import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

interface ToastProps {
  visible: boolean;
  message: string;
  onHide: () => void;
}

const Toast: React.FC<ToastProps> = ({ visible, message, onHide }) => {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onHide, 2000);
      return () => clearTimeout(timer);
    }
  }, [visible, onHide]);
  if (!visible) return null;
  return (
    <View style={{
      position: 'absolute',
      top: 120, // 2 inches ≈ 128px on most mobile screens (1 inch ≈ 64px)
      left: 0,
      right: 0,
      alignItems: 'center',
      zIndex: 9999,
    }}>
      <View style={{
        backgroundColor: '#C8F7C5', // lighter green
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
      }}>
        <Text style={{ color: '#4BB543', fontWeight: 'bold', fontSize: 16 }}>{message}</Text>
      </View>
    </View>
  );
};

export default Toast;
