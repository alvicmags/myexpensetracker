import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '../components/ActionButton';
import { Ionicons } from '@expo/vector-icons';
import {
  getAppState,
  formatMoney,
  sumExpenseThisMonth,
  sumIncomeThisMonth,
  calcBalance,
} from '../utils/appState';

export default function Insights() {
  const [selectedPeriod, setSelectedPeriod] = useState<'This Month' | 'Last Month' | 'Custom'>('This Month');
  const appState = getAppState();
  const currentTime = new Date();

  const expenses = sumExpenseThisMonth(appState.entriesList, currentTime);
  const income = sumIncomeThisMonth(appState.entriesList, currentTime);
  const remainingBudget = appState.monthlyBudget - expenses;
  const netSavings = calcBalance(income, expenses);

  const handleSetReminder = () => {
    Alert.alert('Reminder', 'Reminder feature coming soon!');
  };

  const handleExportData = () => {
    Alert.alert('Export', 'Export feature coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.header}>
          <Text style={styles.title}>Financial Insights</Text>
          <Text style={styles.subtitle}>Your Spending Overview</Text>
          <Text style={styles.period}>{selectedPeriod}</Text>
        </View>

        {/* Period chips: 3 in one row */}
        <View style={styles.chipsBlock}>
          <View style={styles.chipRow}>
            <ActionButton
              title="This Month"
              backgroundColor={selectedPeriod === 'This Month' ? '#007AFF' : '#E5E5EA'}
              textColor={selectedPeriod === 'This Month' ? '#FFFFFF' : '#000000'}
              onPress={() => setSelectedPeriod('This Month')}
              variant="row"
              style={styles.chipBtn}
            />
            <ActionButton
              title="Last Month"
              backgroundColor={selectedPeriod === 'Last Month' ? '#007AFF' : '#E5E5EA'}
              textColor={selectedPeriod === 'Last Month' ? '#FFFFFF' : '#000000'}
              onPress={() => setSelectedPeriod('Last Month')}
              variant="row"
              style={styles.chipBtn}
            />
            <ActionButton
              title="Custom"
              backgroundColor={selectedPeriod === 'Custom' ? '#007AFF' : '#E5E5EA'}
              textColor={selectedPeriod === 'Custom' ? '#FFFFFF' : '#000000'}
              onPress={() => setSelectedPeriod('Custom')}
              variant="row"
              style={styles.chipBtn}
            />
          </View>
        </View>

        {/* Summary card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Expenses</Text>
            <Text style={styles.summaryValue}>{formatMoney(expenses, appState.currencyCode)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Remaining Budget</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: remainingBudget >= 0 ? '#4CAF50' : '#F44336' },
              ]}
            >
              {formatMoney(remainingBudget, appState.currencyCode)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Net Savings</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: netSavings >= 0 ? '#4CAF50' : '#F44336' },
              ]}
            >
              {formatMoney(netSavings, appState.currencyCode)}
            </Text>
          </View>
        </View>

        {/* Chart placeholder */}
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartText}>📊 Expense Breakdown Chart</Text>
          <Text style={styles.chartSubtext}>Coming Soon</Text>
        </View>

        {/* Actions: 2 per row */}
        <View style={styles.actionsBlock}>
          <View style={styles.actionRow}>
            <ActionButton
              title="Set Reminder"
              backgroundColor="#7C3AED"
              onPress={handleSetReminder}
              variant="row"
               icon={<Ionicons name="alarm-outline" size={20} color="#FFF" />}
            />
            <ActionButton
              title="Export Data"
              backgroundColor="#059669"
              onPress={handleExportData}
              variant="row"
               icon={<Ionicons name="download-outline" size={20} color="#FFF" />}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollView: { flex: 1, padding: 16 },

  header: { marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 8 },
  period: { fontSize: 16, fontWeight: '500', color: '#007AFF' },

  chipsBlock: { marginBottom: 16, paddingHorizontal: 12 },
  chipRow: { flexDirection: 'row', gap: 10 },
  chipBtn: { marginBottom: 0, height: 44 }, // a bit shorter to feel like chips

  summaryCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: { fontSize: 16, color: '#666' },
  summaryValue: { fontSize: 16, fontWeight: '600', color: '#000' },

  chartPlaceholder: {
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    marginBottom: 24,
  },
  chartText: { fontSize: 18, fontWeight: '600', color: '#666', marginBottom: 8 },
  chartSubtext: { fontSize: 14, color: '#999' },

  actionsBlock: { marginBottom: 24, paddingHorizontal: 12 },
  actionRow: { flexDirection: 'row', gap: 12 },
});
