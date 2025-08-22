// components/AddModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type Props = { visible: boolean; onClose: () => void };

// Only allow routes we actually use
type KnownPath = '/add' | '/manual';

export default function AddModal({ visible, onClose }: Props) {
  const go = (path: KnownPath) => {
    try {
      router.push(path);
      onClose();
    } catch {
      Alert.alert('Navigation error', 'Destination not found yet.');
    }
  };

  const onScan = () => {
    Alert.alert(
      'Scan Barcode (Pro)',
      'This feature is part of the Pro version.\nYou can input items manually for now.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Input Manually', onPress: () => go('/manual') },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Quick Actions</Text>

          <TouchableOpacity style={styles.row} activeOpacity={0.9} onPress={() => go('/add')}>
            <Ionicons name="create-outline" size={20} color="#111827" />
            <Text style={styles.rowText}>Add Transaction</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} activeOpacity={0.9} onPress={onScan}>
            <Ionicons name="barcode-outline" size={20} color="#111827" />
            <Text style={styles.rowText}>Scan Barcode (Pro)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.row} activeOpacity={0.9} onPress={() => go('/manual')}>
            <Ionicons name="calculator-outline" size={20} color="#111827" />
            <Text style={styles.rowText}>Manual Input</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16, gap: 10 },
  title: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 4 },
  row: {
    height: 56, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF', paddingHorizontal: 12, alignItems: 'center',
    flexDirection: 'row', gap: 10,
  },
  rowText: { fontSize: 16, color: '#111827', fontWeight: '500' },
  closeBtn: { marginTop: 6, height: 48, borderRadius: 10, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontWeight: '600' },
});
