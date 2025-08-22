// components/ActionButton.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
  variant?: 'full' | 'row';
  icon?: React.ReactNode; // ← add this
}

export default function ActionButton({
  title,
  onPress,
  backgroundColor = '#2563EB',
  textColor = '#FFFFFF',
  style,
  variant = 'full',
  icon,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.base,
        variant === 'row' ? styles.row : styles.full,
        { backgroundColor },
        style,
      ]}
    >
      <View style={styles.inner}>
        {icon ? <View style={{ marginRight: 8 }}>{icon}</View> : null}
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  full: {
    width: '100%',
    height: 50,
  },
  row: {
    flex: 1,
    height: 50,
    marginHorizontal: 6,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 16, fontWeight: '600' },
});
