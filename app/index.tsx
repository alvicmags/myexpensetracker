import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import SummaryCard from '../components/SummaryCard';
import ActionButton from '../components/ActionButton';
import { 
  getAppState, 
  formatMoney, 
  sumIncomeThisMonth, 
  sumExpenseThisMonth, 
  calcBalance 
} from '../utils/appState';

export default function Home() {
  const [appState] = useState(getAppState());
  const currentTime = new Date();
  
  const income = sumIncomeThisMonth(appState.entriesList, currentTime);
  const expenses = sumExpenseThisMonth(appState.entriesList, currentTime);
  const balance = calcBalance(income, expenses);

  const summaryData = [
    {
      id: '1',
      title: 'Income',
      amount: formatMoney(income, appState.currencyCode),
      backgroundColor: '#E8F5E9',
      iconName: 'arrow-upward' as const,
      iconColor: '#4CAF50',
    },
    {
      id: '2',
      title: 'Expenses',
      amount: formatMoney(expenses, appState.currencyCode),
      backgroundColor: '#FFEBEE',
      iconName: 'arrow-downward' as const,
      iconColor: '#F44336',
    },
    {
      id: '3',
      title: 'Balance',
      amount: formatMoney(balance, appState.currencyCode),
      backgroundColor: '#E3F2FD',
      iconName: 'account-balance-wallet' as const,
      iconColor: '#2196F3',
    },
    {
      id: '4',
      title: 'Budget',
      amount: formatMoney(appState.monthlyBudget, appState.currencyCode),
      backgroundColor: '#E0F7FA',
      iconName: 'savings' as const,
      iconColor: '#009688',
    },
  ];

  const latestEntries = appState.entriesList.slice(-5).reverse();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>
            Welcome 👋{appState.userFirstName ? `, ${appState.userFirstName}` : ''}
          </Text>
          <Text style={styles.subtitle}>Here's your financial summary</Text>
        </View>

        <FlatList
          data={summaryData}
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
          columnWrapperStyle={styles.row}
          style={styles.grid}
          scrollEnabled={false}
        />
        <View style={styles.buttonsContainer}>
          <ActionButton
            title="Add Expense"
            backgroundColor="#F44336"
            onPress={() => router.push('/add')}
          />
          <ActionButton
            title="Add Income"
            backgroundColor="#4CAF50"
            onPress={() => router.push('/add')}
          />
          <ActionButton
            title="Set Budget"
            backgroundColor="#10BACE"
            onPress={() => {}}
          />
          <ActionButton
            title="My Debt"
            backgroundColor="#F59E0B"
            onPress={() => router.push('/add')}
          />
        </View>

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
                  name={entry.type === 'Income' ? 'arrow-upward' : 'arrow-downward'}
                  size={24}
                  color={entry.type === 'Income' ? '#4CAF50' : '#F44336'}
                />
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionCategory}>
                    {entry.category || 'Uncategorized'}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {new Date(entry.date).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: entry.type === 'Income' ? '#4CAF50' : '#F44336' }
                ]}>
                  {formatMoney(entry.amount, appState.currencyCode)}
                </Text>
              </View>
            ))
          )}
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
  header: {
    marginBottom: 24,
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
  },
  grid: {
    marginBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  buttonsContainer: {
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  transactionsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#000',
  },
  placeholder: {
    padding: 24,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 16,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  transactionDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
});