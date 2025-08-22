// app/manual.tsx
import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '../components/ActionButton';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function Manual() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Manual Input</Text>
        <Text style={styles.sub}>Calculate your total before checkout. (Coming soon)</Text>

        <View style={{ marginTop: 12 }}>
          <ActionButton
            title="Add Line Item"
            backgroundColor="#2563EB"
            onPress={() => Alert.alert('Coming soon')}
            icon={<Ionicons name="add-circle-outline" size={20} color="#FFF" />}
            variant="full"
          />
          <ActionButton
            title="Back"
            backgroundColor="#111827"
            onPress={() => router.back()}
            icon={<Ionicons name="chevron-back-outline" size={20} color="#FFF" />}
            variant="full"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  sub: { marginTop: 6, color: '#6B7280' },
});
