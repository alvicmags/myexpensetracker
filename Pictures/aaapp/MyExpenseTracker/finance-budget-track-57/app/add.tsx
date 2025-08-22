// app/add.tsx
import React, { useMemo, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import Dropdown from '../components/Dropdown';
import ActionButton from '../components/ActionButton';
import { getAppState } from '../utils/appState';
import { addEntry, type EntryType } from '../utils/entriesStorage';

export default function Add() {
  const appState = getAppState();

  const [type, setType] = useState<EntryType>('Expense');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState<string>('');
  const [showPicker, setShowPicker] = useState(false);

  // Categories with icons (emoji)
  const expenseOptions = [
    '🛒 Groceries',
    '🍽️ Food & Dining',
    '🛍️ Shopping',
    '💡 Bills & Utilities',
    '🛡️ Insurance',
    '🏠 Mortgage',
    '🏢 Government Dues',
    '🏥 Healthcare Bills',
    '🎬 Entertainment',
    '🎓 Education',
    '📈 Investment',
    '🪙 Stocks/Crypto',
    '📦 Other',
  ];
  const incomeOptions = [
    '💼 Salary',
    '🧑‍💻 Freelance',
    '🏪 Business',
    '📈 Investment',
    '🎁 Gift',
    '📦 Other',
  ];
  const debtOptions = [
    '🏠 Home Loan',
    '🚗 Car Loan',
    '🏬 Home Credit',
    '🏦 Bank Loan',
    '📦 Other Loans',
  ];

  const categoryOptions = useMemo(() => {
    if (type === 'Expense') return expenseOptions;
    if (type === 'Income') return incomeOptions;
    return debtOptions;
  }, [type]);

  // keep category valid on type change
  useEffect(() => {
    if (!categoryOptions.includes(category)) {
      setCategory(categoryOptions[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, categoryOptions.join('|')]);

  const onChangeDate = (_: any, selected?: Date) => {
    setShowPicker(false);
    if (selected) {
      const y = selected.getFullYear();
      const m = String(selected.getMonth() + 1).padStart(2, '0');
      const d = String(selected.getDate()).padStart(2, '0');
      setDate(`${y}-${m}-${d}`);
    }
  };

  const onSave = async () => {
    const n = Number(amount.replace(/,/g, '.'));
    if (!n || n <= 0) {
      Alert.alert('Missing amount', 'Please enter a valid amount.');
      return;
    }

    const entry = {
      id: `${Date.now()}`,
      type,
      amount: n,
      category: category || categoryOptions[0],
      date,
      notes: notes?.trim() || undefined,
    };

    try {
      await addEntry(entry);
      router.back(); // Home will refresh and recalc totals
    } catch {
      Alert.alert('Error', 'Failed to save entry.');
    }
  };

  const onScan = () => Alert.alert('Scan Receipt', 'Coming soon!');
  const onUpload = () => Alert.alert('Upload Screenshot', 'Coming soon!');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 28 }}>
        <Text style={styles.title}>Add Transaction</Text>
        <Text style={styles.subtitle}>Fill the details below</Text>

        {/* Type selector */}
        <View style={styles.segmentRow}>
          {(['Expense', 'Income', 'Debt'] as EntryType[]).map((t) => {
            const active = t === type;
            return (
              <TouchableOpacity
                key={t}
                onPress={() => setType(t)}
                style={[styles.segment, active ? styles.segmentActive : styles.segmentIdle]}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.segmentText,
                    active ? styles.segmentTextActive : styles.segmentTextIdle,
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Amount */}
        <View style={styles.field}>
          <Text style={styles.label}>Amount ({appState.currencyCode || 'PHP'})</Text>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            keyboardType="decimal-pad"
            style={styles.input}
          />
        </View>

        {/* Category */}
        <View style={styles.field}>
          <Dropdown
            label={`${type} Category`}
            options={categoryOptions}
            value={category || categoryOptions[0]}
            onSelect={setCategory}
          />
        </View>

        {/* Date */}
        <View style={styles.field}>
          <Text style={styles.label}>Date</Text>
          <View style={styles.inlineRow}>
            <View style={styles.datePill}>
              <Text style={styles.dateText}>{date}</Text>
            </View>
            <ActionButton
              title="Change Date"
              backgroundColor="#2563EB"
              onPress={() => setShowPicker(true)}
              variant="row"
              style={{ marginBottom: 0 }}
            />
          </View>

          {showPicker && (
            <DateTimePicker
              value={new Date(date)}
              mode="date"
              display={Platform.select({ ios: 'spinner', android: 'calendar' })}
              onChange={onChangeDate}
            />
          )}
        </View>

        {/* Notes (above actions) */}
        <View style={styles.field}>
          <Text style={styles.label}>Notes (optional)</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Add a short note…"
            style={[styles.input, styles.notes]}
            multiline
          />
        </View>

        {/* Actions (Save → Cancel → Scan → Upload) */}
        <View style={{ marginTop: 8, gap: 10 }}>
          <ActionButton title="Save Transaction" backgroundColor="#059669" onPress={onSave} variant="full" />
          <ActionButton title="Cancel" backgroundColor="#111827" onPress={() => router.back()} variant="full" />
          <ActionButton title="Scan Receipt" backgroundColor="#9333EA" onPress={onScan} variant="full" />
          <ActionButton title="Upload Screenshot" backgroundColor="#E11D48" onPress={onUpload} variant="full" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#000' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4, marginBottom: 16 },

  field: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  label: { fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 8 },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#FFF',
  },
  notes: { minHeight: 96, textAlignVertical: 'top' },

  segmentRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  segment: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  segmentIdle: { backgroundColor: '#F3F4F6', borderColor: '#E5E7EB' },
  segmentActive: { backgroundColor: '#111827', borderColor: '#111827' },
  segmentText: { fontSize: 14, fontWeight: '600' },
  segmentTextIdle: { color: '#111827' },
  segmentTextActive: { color: '#FFFFFF' },

  inlineRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  datePill: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flex: 1,
  },
  dateText: { fontSize: 16, color: '#000' },
});
