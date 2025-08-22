import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import ActionButton from './ActionButton';

interface AddModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function AddModal({ visible, onClose }: AddModalProps) {
  const handleAddTransaction = () => {
    onClose();
    router.push('/add');
  };

  const handleScanBarcode = () => {
    Alert.alert(
      'Scan Barcode',
      'This is a Pro Version feature',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Manual Input', 
          onPress: () => {
            onClose();
            handleManualInput();
          }
        }
      ]
    );
  };

  const handleManualInput = () => {
    Alert.alert('Manual Input', 'Coming Soon - Manual payable calculator');
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Add Options</Text>
          
          <ActionButton
            title="Add Transaction"
            backgroundColor="#007AFF"
            onPress={handleAddTransaction}
          />
          
          <ActionButton
            title="Scan Barcode"
            backgroundColor="#FF9500"
            onPress={handleScanBarcode}
          />
          
          <ActionButton
            title="Manual Input"
            backgroundColor="#34C759"
            onPress={handleManualInput}
          />
          
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '85%',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#000',
  },
  cancelButton: {
    marginTop: 16,
    paddingVertical: 12,
  },
  cancelText: {
    fontSize: 16,
    color: '#FF3B30',
    fontWeight: '600',
  },
});