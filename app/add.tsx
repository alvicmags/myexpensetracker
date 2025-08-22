import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import ActionButton from '../components/ActionButton';
import Dropdown from '../components/Dropdown';
import { getAppState, updateAppState, Entry } from '../utils/appState';

export default function Add() {
  const [entryType, setEntryType] = useState<'Expense' | 'Income' | 'Debt'>('Expense');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const appState = getAppState();

  const getCategories = () => {
    switch (entryType) {
      case 'Expense':
        return ['Grocery', 'Insurance', 'Loans Payment', 'Government Dues', 'Rent', 'Telco', 'Other'];
      case 'Income':
        return ['Salary', 'Bonus', 'Gift', 'Other'];
      case 'Debt':
        return ['Loans Payment', 'Credit Card', 'Personal Loan', 'Other'];
      default:
        return ['Other'];
    }
  };

  const handleSave = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (!category) {
      Alert.alert('Error', 'Please select a category');
      return;
    }

    const newEntry: Entry = {
      id: Date.now().toString(),
      type: entryType,
      amount: parseFloat(amount),
      category,
      date: new Date(date).toISOString(),
      notes,
      source: 'manual',
      paid: entryType === 'Debt' ? false : undefined,
    };

    const updatedEntries = [...appState.entriesList, newEntry];
    updateAppState({ entriesList: updatedEntries });
    
    Alert.alert('Success', 'Transaction saved ✓');
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Add Transaction</Text>
        <Dropdown
          label="Transaction Type"
          value={entryType}
          options={['Expense', 'Income', 'Debt']}
          onSelect={(value) => setEntryType(value as 'Expense' | 'Income' | 'Debt')}
          placeholder="Select transaction type"
        />
        <Dropdown
          label="Category"
          value={category}
          options={getCategories()}
          onSelect={setCategory}
          placeholder="Select category"
        />

        <View style={styles.section}>
          <Text style={styles.label}>Amount ({appState.currencyCode})</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0.00"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Date</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Notes (Optional)</Text>
          <TextInput
            style={[styles.input, styles.multilineInput]}
            value={notes}
            onChangeText={setNotes}
            multiline
            placeholder="Add notes..."
          />
        </View>

        <View style={styles.buttonContainer}>
          <ActionButton
            title="Save Transaction"
            backgroundColor="#0EA5E9"
            onPress={handleSave}
          />
        </View>

        <View style={styles.buttonRow}>
          <ActionButton
            title="📷 Scan Receipt"
            backgroundColor="#9CA3AF"
            onPress={() => Alert.alert('Feature', 'OCR feature coming soon!')}
          />
          <ActionButton
            title="📱 Upload Screenshot"
            backgroundColor="#9CA3AF"
            onPress={() => Alert.alert('Feature', 'Upload feature coming soon!')}
          />
        </View>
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
    marginBottom: 24,
    color: '#000',
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginVertical: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
});