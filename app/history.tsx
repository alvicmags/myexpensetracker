import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import ActionButton from '../components/ActionButton';
import { getAppState, clearAllData, formatMoney, Entry } from '../utils/appState';

export default function History() {
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const appState = getAppState();

  const filters = ['All', 'Income', 'Expenses', 'Debt Payments', 'This Month', 'Last Month'];

  const getFilteredEntries = (): Entry[] => {
    let filtered = appState.entriesList;

    // Apply search filter
    if (searchText) {
      filtered = filtered.filter(entry => 
        entry.category.toLowerCase().includes(searchText.toLowerCase()) ||
        (entry.notes && entry.notes.toLowerCase().includes(searchText.toLowerCase()))
      );
    }

    // Apply type/date filter
    if (selectedFilter === 'Income') {
      filtered = filtered.filter(entry => entry.type === 'Income');
    } else if (selectedFilter === 'Expenses') {
      filtered = filtered.filter(entry => entry.type === 'Expense');
    } else if (selectedFilter === 'Debt Payments') {
      filtered = filtered.filter(entry => entry.type === 'Debt');
    } else if (selectedFilter === 'This Month') {
      const now = new Date();
      filtered = filtered.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getMonth() === now.getMonth() && 
               entryDate.getFullYear() === now.getFullYear();
      });
    } else if (selectedFilter === 'Last Month') {
      const now = new Date();
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
      filtered = filtered.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getMonth() === lastMonth.getMonth() && 
               entryDate.getFullYear() === lastMonth.getFullYear();
      });
    }

    return filtered.reverse(); // Show newest first
  };

  const handleResetApp = () => {
    Alert.alert(
      'Reset App',
      'Erase all transactions and settings?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            clearAllData();
            Alert.alert('Success', 'App reset ✓');
          },
        },
      ]
    );
  };

  const renderTransaction = ({ item }: { item: Entry }) => {
    const getIcon = () => {
      switch (item.type) {
        case 'Income':
          return <MaterialIcons name="arrow-upward" size={24} color="#4CAF50" />;
        case 'Expense':
          return <MaterialIcons name="arrow-downward" size={24} color="#F44336" />;
        case 'Debt':
          return <MaterialIcons name="receipt-long" size={24} color="#FF9800" />;
      }
    };

    const getAmountColor = () => {
      switch (item.type) {
        case 'Income':
          return '#4CAF50';
        case 'Expense':
          return '#F44336';
        case 'Debt':
          return '#FF9800';
      }
    };

    return (
      <View style={styles.transactionRow}>
        {getIcon()}
        <View style={styles.transactionInfo}>
          <Text style={styles.transactionCategory}>
            {item.category || 'Uncategorized'}
          </Text>
          <Text style={styles.transactionDate}>
            {new Date(item.date).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
            {item.store && ` • ${item.store}`}
          </Text>
        </View>
        <Text style={[styles.transactionAmount, { color: getAmountColor() }]}>
          {formatMoney(item.amount, appState.currencyCode)}
        </Text>
      </View>
    );
  };

  const filteredEntries = getFilteredEntries();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>All your financial activity</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search transactions..."
          value={searchText}
          onChangeText={setSearchText}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
          {filters.map((filter) => (
            <ActionButton
              key={filter}
              title={filter}
              backgroundColor={selectedFilter === filter ? '#007AFF' : '#E5E5EA'}
              textColor={selectedFilter === filter ? '#FFFFFF' : '#000000'}
              onPress={() => setSelectedFilter(filter)}
            />
          ))}
        </ScrollView>

        <FlatList
          data={filteredEntries}
          renderItem={renderTransaction}
          keyExtractor={(item) => item.id}
          style={styles.transactionsList}
          scrollEnabled={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No transactions found</Text>
            </View>
          }
        />

        <View style={styles.managementSection}>
          <Text style={styles.sectionTitle}>Export Data</Text>
          <ActionButton
            title="Export Data"
            backgroundColor="#059669"
            onPress={() => Alert.alert('Export', 'Export feature coming soon!')}
          />
        </View>

        <View style={styles.managementSection}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <ActionButton
            title="Reset App"
            backgroundColor="#DC2626"
            onPress={handleResetApp}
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
    marginBottom: 20,
    color: '#000',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  filterContainer: {
    marginBottom: 20,
  },
  transactionsList: {
    marginBottom: 24,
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
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  managementSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
});