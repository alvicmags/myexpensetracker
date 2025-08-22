// components/IntroOverlay.tsx
import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated, Dimensions } from 'react-native';

export default function IntroOverlay({ visible }: { visible: boolean }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    if (!visible) return;
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.timing(slide, { toValue: 0, duration: 350, useNativeDriver: true }),
      ]),
      Animated.delay(600),
      Animated.timing(opacity, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]).start();
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, { opacity, transform: [{ translateY: slide }] }]}>
      <View style={styles.card}>
        <Image source={require('../icon.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>My Expense Tracker</Text>
        <Text style={styles.tagline}>Track your expenses and budget wisely</Text>
      </View>
    </Animated.View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: { width: Math.min(width * 0.8, 360), alignItems: 'center' },
  logo: { width: 120, height: 120, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#fff', textAlign: 'center' },
  tagline: { marginTop: 6, fontSize: 14, color: '#d1d5db', textAlign: 'center' },
});
