// app/index.tsx
import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import SummaryCard from '../components/SummaryCard';
import BudgetModal from '../components/BudgetModal';
import { getSavedBudget, saveBudget, type BudgetPeriod } from '../utils/budgetStorage';
import { getEntries, type Entry } from '../utils/entriesStorage';
import {
  getAppState,
  formatMoney,
  sumIncomeThisMonth,
  sumExpenseThisMonth,
  calcBalance,
} from '../utils/appState';

export default function Home() {
  const [appState] = useState(getAppState());
  const now = new Date();

  // ── Entries (persisted) ─────────────────────────────────────────────────────
  const [entries, setEntries] = useState<Entry[]>([]);

  const loadEntries = async () => {
    const saved = await getEntries();
    // If you want to include any preloaded entries from appState, merge here:
    // const merged = [...(appState.entriesList || []), ...saved];
    const merged = saved; // use only saved
    setEntries(merged.sort((a, b) => (a.date > b.date ? 1 : -1)));
  };

  useEffect(() => {
    loadEntries();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      loadEntries();
    }, [])
  );

  // Compute monthly totals from persisted entries
  const income = sumIncomeThisMonth(entries as any, now);
  const expenses = sumExpenseThisMonth(entries as any, now);
  const balance = calcBalance(income, expenses);

  // ── Budget (persisted) ──────────────────────────────────────────────────────
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [savedBudget, setSavedBudgetState] = useState<{ amount: number; period: BudgetPeriod } | null>(null);

  useEffect(() => {
    (async () => {
      const b = await getSavedBudget();
      if (b) setSavedBudgetState(b);
    })();
  }, []);

  const budgetAmount = savedBudget?.amount ?? appState.monthlyBudget;
  const budgetDisplay = savedBudget
    ? `${formatMoney(savedBudget.amount, appState.currencyCode)} / ${savedBudget.period === 'weekly' ? 'Weekly' : 'Monthly'}`
    : formatMoney(budgetAmount, appState.currencyCode);

  /* ---------- Top: summary cards ---------- */
  const summaryData = useMemo(
    () => [
      {
        id: 'inc',
        title: 'Income',
        amount: formatMoney(income, appState.currencyCode),
        backgroundColor: '#E8F5E9',
        iconName: 'arrow-upward' as const,
        iconColor: '#4CAF50',
      },
      {
        id: 'exp',
        title: 'Expenses',
        amount: formatMoney(expenses, appState.currencyCode),
        backgroundColor: '#FFEBEE',
        iconName: 'arrow-downward' as const,
        iconColor: '#F44336',
      },
      {
        id: 'bal',
        title: 'Balance',
        amount: formatMoney(balance, appState.currencyCode),
        backgroundColor: '#E3F2FD',
        iconName: 'account-balance-wallet' as const,
        iconColor: '#2196F3',
      },
      {
        id: 'bud',
        title: 'Budget',
        amount: budgetDisplay,
        backgroundColor: '#E0F7FA',
        iconName: 'savings' as const,
        iconColor: '#009688',
      },
    ],
    [income, expenses, balance, budgetDisplay, appState.currencyCode]
  );

  /* ---------- Actions ---------- */
  const actionData = useMemo(
    () => [
      {
        id: 'add-exp',
        title: 'Add Expense',
        backgroundColor: '#FF6B6B',
        icon: <Ionicons name="remove-circle-outline" size={20} color="#EF4444" />,
        onPress: () => router.push('/add'),
      },
      {
        id: 'add-inc',
        title: 'Add Income',
        backgroundColor: '#4CAF50',
        icon: <Ionicons name="add-circle-outline" size={20} color="#10B981" />,
        onPress: () => router.push('/add'),
      },
      {
        id: 'set-bud',
        title: 'Set Budget',
        backgroundColor: '#4DD0E1',
        icon: <Ionicons name="wallet-outline" size={20} color="#0EA5A3" />,
        onPress: () => setShowBudgetModal(true),
      },
      {
        id: 'my-debt',
        title: 'My Debt',
        backgroundColor: '#FFF3E0',
        icon: <Ionicons name="card-outline" size={20} color="#FFD54F" />,
        onPress: () => router.push('/add'),
      },
    ],
    []
  );

  const latestEntries = [...entries].slice(-5).reverse();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.inner}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>
              Welcome 👋{appState.userFirstName ? `, ${appState.userFirstName}` : ''}
            </Text>
            <Text style={styles.subtitle}>Here's your financial summary</Text>
          </View>

          {/* Summary grid */}
          <FlatList
            data={summaryData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SummaryCard
                title={item.title}
                amount={item.amount}
                backgroundColor={item.backgroundColor}
                iconName={item.iconName}
                iconColor={item.iconColor}
              />
            )}
            numColumns={2}
            columnWrapperStyle={styles.gridRow}
            style={styles.grid}
            scrollEnabled={false}
          />

          {/* Actions grid */}
          <FlatList
            data={actionData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={item.onPress}
                style={[styles.actionCard, { backgroundColor: item.backgroundColor }]}
              >
                <View style={styles.actionHeader}>
                  {item.icon}
                  <Text style={styles.actionTitle}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            )}
            numColumns={2}
            columnWrapperStyle={styles.gridRow}
            style={styles.grid}
            scrollEnabled={false}
          />

          {/* Latest transactions */}
          <View style={styles.transactionsSection}>
            <Text style={styles.sectionTitle}>Latest Transactions</Text>
            {latestEntries.length === 0 ? (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>No transactions yet</Text>
              </View>
            ) : (
              latestEntries.map((entry, index) => (
                <View key={index} style={styles.transactionRow}>
                  <MaterialIcons
                    name={entry.type === 'Income' ? 'arrow-upward' : entry.type === 'Expense' ? 'arrow-downward' : 'account-balance'}
                    size={24}
                    color={
                      entry.type === 'Income' ? '#4CAF50' : entry.type === 'Expense' ? '#F44336' : '#F59E0B'
                    }
                  />
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionCategory}>{entry.category || 'Uncategorized'}</Text>
                    <Text style={styles.transactionDate}>{new Date(entry.date).toLocaleDateString()}</Text>
                  </View>
                  <Text
                    style={[
                      styles.transactionAmount,
                      { color: entry.type === 'Income' ? '#4CAF50' : entry.type === 'Expense' ? '#F44336' : '#F59E0B' },
                    ]}
                  >
                    {formatMoney(entry.amount, appState.currencyCode)}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* Budget Modal */}
      <BudgetModal
        visible={showBudgetModal}
        onClose={() => setShowBudgetModal(false)}
        currencyCode={appState.currencyCode}
        initialAmount={savedBudget?.amount ?? budgetAmount}
        initialPeriod={savedBudget?.period ?? 'monthly'}
        onSave={async (amount: number, period: BudgetPeriod) => {
          const next = { amount, period };
          setSavedBudgetState(next);
          await saveBudget(next);
          setShowBudgetModal(false);
        }}
      />
    </SafeAreaView>
  );
}

/* ---------- Styles ---------- */
const MAX_W = 720;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { padding: 16, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MAX_W },
  header: { marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },

  grid: { marginBottom: 12, paddingHorizontal: 8 },
  gridRow: { justifyContent: 'center', marginBottom: 8 },

  actionCard: {
    flex: 1, minWidth: 150, maxWidth: 200, height: 80,
    borderRadius: 12, padding: 12, margin: 8, justifyContent: 'center',
  },
  actionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' },
  actionTitle: { fontSize: 16, fontWeight: '600', color: '#0F172A' },

  transactionsSection: { marginTop: 8, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#000' },
  placeholder: { padding: 24, backgroundColor: '#F5F5F5', borderRadius: 12, alignItems: 'center' },
  placeholderText: { color: '#666', fontSize: 16 },

  transactionRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E5E5EA',
  },
  transactionInfo: { flex: 1, marginLeft: 12 },
  transactionCategory: { fontSize: 16, fontWeight: '500', color: '#000' },
  transactionDate: { fontSize: 14, color: '#666', marginTop: 2 },
  transactionAmount: { fontSize: 16, fontWeight: '600' },
});
