import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ActionButtonProps {
  title: string;
  backgroundColor: string;
  onPress: () => void;
  textColor?: string;
}

export default function ActionButton({ 
  title, 
  backgroundColor, 
  onPress, 
  textColor = '#FFFFFF' 
}: ActionButtonProps) {
  return (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor }]} 
      onPress={onPress}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});