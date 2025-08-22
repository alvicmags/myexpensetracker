import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '../components/ActionButton';
import Dropdown from '../components/Dropdown';
import { getAppState, updateAppState, clearAllData } from '../utils/appState';

export default function Settings() {
  const [firstName, setFirstName] = useState(getAppState().userFirstName);
  const [currency, setCurrency] = useState(getAppState().currencyCode);

  const handleSave = () => {
    updateAppState({ userFirstName: firstName, currencyCode: currency });
    Alert.alert('Success', 'Settings saved ✓');
  };

  const handleReset = () => {
    Alert.alert('Reset App', 'Erase all data?', [
      { text: 'Cancel' },
      { text: 'Reset', onPress: () => { clearAllData(); Alert.alert('Reset', 'App reset ✓'); } }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Settings</Text>
          <Text style={styles.label}>Enter your first name</Text>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Enter your first name"
          />
          <ActionButton
            title="Save Changes"
            backgroundColor="#007AFF"
            onPress={handleSave}
          />
        </View>

        <Dropdown
          label="Currency"
          value={currency}
          options={['PHP', 'USD', 'EUR', 'SGD', 'JPY']}
          onSelect={setCurrency}
          placeholder="Select currency"
        />

        <ActionButton
          title="Reset App"
          backgroundColor="#F44336"
          onPress={handleReset}
        />
        <ActionButton
          title="Send Feedback"
          backgroundColor="#4CAF50"
          onPress={() => Alert.alert('Feedback', 'Feature coming soon!')}
        />
        <ActionButton
          title="How to Use the App"
          backgroundColor="#8B5CF6"
          onPress={() => Alert.alert('Help', 'Help guide coming soon!')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#000',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
});