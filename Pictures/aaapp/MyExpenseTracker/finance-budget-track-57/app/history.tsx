// app/history.tsx
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { getAppState, formatMoney } from '../utils/appState';
import ActionButton from '../components/ActionButton';

type EntryType = 'Income' | 'Expenses' | 'Debt';
type Period = 'This Month' | 'Last Month' | 'Custom';

export default function History() {
  const insets = useSafeAreaInsets();
  const appState = getAppState();
  const { entriesList, currencyCode } = appState;

  const [selectedType, setSelectedType] = useState<EntryType>('Expenses');
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('This Month');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'new' | 'old' | 'high' | 'low'>('new');

  // Period ranges (UI only)
  const now = new Date();
  const firstDayThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const firstDayLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastDayLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  // Helper: normalize entry.type to our chips
  const mapType = (t: string): EntryType => {
    if (t === 'Income') return 'Income';
    if (t === 'Debt') return 'Debt';
    return 'Expenses';
  };

  // Filter + search + sort
  const filtered = useMemo(() => {
    let list = entriesList.filter((e) => mapType(e.type) === selectedType);

    list = list.filter((e) => {
      const d = new Date(e.date);
      if (selectedPeriod === 'This Month') return d >= firstDayThisMonth;
      if (selectedPeriod === 'Last Month') return d >= firstDayLastMonth && d <= lastDayLastMonth;
      return true; // Custom → all for now
    });

    if (search.trim().length) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          (e.category || '').toLowerCase().includes(q) ||
          (e.notes || '').toLowerCase().includes(q)
      );
    }

    list = [...list].sort((a, b) => {
      if (sort === 'new') return +new Date(b.date) - +new Date(a.date);
      if (sort === 'old') return +new Date(a.date) - +new Date(b.date);
      if (sort === 'high') return (b.amount || 0) - (a.amount || 0);
      return (a.amount || 0) - (b.amount || 0);
    });

    return list;
  }, [
    entriesList,
    selectedType,
    selectedPeriod,
    search,
    sort,
    firstDayThisMonth,
    firstDayLastMonth,
    lastDayLastMonth,
  ]);

  // Group by date label
  const groups = useMemo(() => {
    const byDay: Record<string, typeof filtered> = {};
    for (const e of filtered) {
      const d = new Date(e.date);
      const label = dayLabel(d, now);
      if (!byDay[label]) byDay[label] = [];
      byDay[label].push(e);
    }
    const orderedLabels: string[] = [];
    const seen = new Set<string>();
    for (const e of filtered) {
      const lbl = dayLabel(new Date(e.date), now);
      if (!seen.has(lbl)) {
        orderedLabels.push(lbl);
        seen.add(lbl);
      }
    }
    return { byDay, orderedLabels };
  }, [filtered, now]);

  // Footer totals for current filters
  const totals = useMemo(() => {
    let income = 0, expenses = 0, debt = 0;
    for (const e of filtered) {
      if (mapType(e.type) === 'Income') income += e.amount || 0;
      if (mapType(e.type) === 'Expenses') expenses += e.amount || 0;
      if (mapType(e.type) === 'Debt') debt += e.amount || 0;
    }
    const net = income - expenses - debt;
    return { income, expenses, debt, net };
  }, [filtered]);

  // Export (UI only)
  const onExport = () => {
    Alert.alert('Export Data', 'Choose format (UI only)', [
      { text: 'CSV', onPress: () => {} },
      { text: 'PDF', onPress: () => {} },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Scrollable content; bottom padding accounts for the fixed export button */}
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 50 + insets.bottom + 16 }]}>
        <View style={styles.inner}>
          {/* Header */}
          <View style={styles.headerBlock}>
            <Text style={styles.title}>Transaction History</Text>
            <Text style={styles.subtitle}>Review and filter your past activity</Text>
          </View>

          {/* Type chips */}
          <View style={chipStyles.group}>
            <Chip
              label="Income"
              icon={<Ionicons name="arrow-up-circle-outline" size={16} color={selectedType === 'Income' ? '#FFF' : '#111827'} />}
              active={selectedType === 'Income'}
              onPress={() => setSelectedType('Income')}
            />
            <Chip
              label="Expenses"
              icon={<Ionicons name="arrow-down-circle-outline" size={16} color={selectedType === 'Expenses' ? '#FFF' : '#111827'} />}
              active={selectedType === 'Expenses'}
              onPress={() => setSelectedType('Expenses')}
            />
            <Chip
              label="Debt"
              icon={<Ionicons name="card-outline" size={16} color={selectedType === 'Debt' ? '#FFF' : '#111827'} />}
              active={selectedType === 'Debt'}
              onPress={() => setSelectedType('Debt')}
            />
          </View>

          {/* Period chips */}
          <View style={[chipStyles.group, { marginTop: 8 }]}>
            <Chip
              label="This Month"
              icon={<Ionicons name="calendar-outline" size={16} color={selectedPeriod === 'This Month' ? '#FFF' : '#111827'} />}
              active={selectedPeriod === 'This Month'}
              onPress={() => setSelectedPeriod('This Month')}
            />
            <Chip
              label="Last Month"
              icon={<Ionicons name="time-outline" size={16} color={selectedPeriod === 'Last Month' ? '#FFF' : '#111827'} />}
              active={selectedPeriod === 'Last Month'}
              onPress={() => setSelectedPeriod('Last Month')}
            />
            <Chip
              label="Custom"
              icon={<Ionicons name="calendar-number-outline" size={16} color={selectedPeriod === 'Custom' ? '#FFF' : '#111827'} />}
              active={selectedPeriod === 'Custom'}
              onPress={() => setSelectedPeriod('Custom')}
            />
          </View>

          {/* Custom range placeholder */}
          {selectedPeriod === 'Custom' ? (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.customBtn}
              onPress={() => {}}
            >
              <Ionicons name="calendar" size={18} color="#2563EB" />
              <Text style={styles.customBtnText}>Select date range (coming soon)</Text>
            </TouchableOpacity>
          ) : null}

          {/* Search + Sort (UI only) */}
          <View style={styles.searchSortRow}>
            <View style={styles.searchWrap}>
              <Ionicons name="search-outline" size={16} color="#6B7280" />
              <TextInput
                placeholder="Search category or notes…"
                placeholderTextColor="#9CA3AF"
                value={search}
                onChangeText={setSearch}
                style={styles.searchInput}
              />
            </View>
            <TouchableOpacity
              onPress={() => {
                const next =
                  sort === 'new' ? 'old' :
                  sort === 'old' ? 'high' :
                  sort === 'high' ? 'low' : 'new';
                setSort(next);
              }}
              activeOpacity={0.85}
              style={styles.sortBtn}
            >
              <Ionicons name="swap-vertical-outline" size={16} color="#111827" />
              <Text style={styles.sortText}>
                {sort === 'new' && 'Newest'}
                {sort === 'old' && 'Oldest'}
                {sort === 'high' && 'Amount ↑'}
                {sort === 'low' && 'Amount ↓'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Grouped list */}
          <View style={{ marginTop: 8 }}>
            {groups.orderedLabels.length === 0 ? (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>No transactions for these filters</Text>
              </View>
            ) : (
              groups.orderedLabels.map((label) => {
                const items = groups.byDay[label] || [];
                const dayTotal = items.reduce((acc, e) => {
                  const s = mapType(e.type);
                  if (s === 'Income') return acc + (e.amount || 0);
                  if (s === 'Expenses' || s === 'Debt') return acc - (e.amount || 0);
                  return acc;
                }, 0);

                return (
                  <View key={label} style={{ marginBottom: 8 }}>
                    <View style={styles.groupHeader}>
                      <Text style={styles.groupTitle}>{label}</Text>
                      <Text
                        style={[
                          styles.groupTotal,
                          { color: dayTotal >= 0 ? '#10B981' : '#EF4444' },
                        ]}
                      >
                        {dayTotal >= 0 ? '+' : '−'} {formatMoney(Math.abs(dayTotal), currencyCode)}
                      </Text>
                    </View>

                    {items.map((entry, idx) => (
                      <View key={`${label}-${idx}`} style={styles.row}>
                        <MaterialIcons
                          name={entry.type === 'Income' ? 'arrow-upward' : 'arrow-downward'}
                          size={22}
                          color={entry.type === 'Income' ? '#10B981' : '#EF4444'}
                        />
                        <View style={styles.rowCenter}>
                          <Text style={styles.rowTitle}>{entry.category || 'Uncategorized'}</Text>
                          <Text style={styles.rowSub}>
                            {new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </Text>
                        </View>
                        <Text
                          style={[
                            styles.rowAmount,
                            { color: entry.type === 'Income' ? '#10B981' : '#EF4444' },
                          ]}
                        >
                          {formatMoney(entry.amount || 0, currencyCode)}
                        </Text>
                      </View>
                    ))}
                  </View>
                );
              })
            )}
          </View>

          {/* Footer summary (not fixed) */}
          <View style={styles.footerSummary}>
            <SummaryPill
              color="#10B981"
              icon={<Ionicons name="trending-up-outline" size={14} color="#10B981" />}
              label="Income"
              value={formatMoney(totals.income, currencyCode)}
            />
            <SummaryPill
              color="#EF4444"
              icon={<Ionicons name="trending-down-outline" size={14} color="#EF4444" />}
              label="Expenses"
              value={formatMoney(totals.expenses, currencyCode)}
            />
            <SummaryPill
              color={totals.net >= 0 ? '#10B981' : '#EF4444'}
              icon={<Ionicons name="calculator-outline" size={14} color={totals.net >= 0 ? '#10B981' : '#EF4444'} />}
              label="Net"
              value={formatMoney(totals.net, currencyCode)}
            />
          </View>
        </View>
      </ScrollView>

      {/* Fixed full-width Export button (bottom center) */}
      <View style={[styles.exportBar, { paddingBottom: insets.bottom + 8 }]}>
        <ActionButton
          title="Export Data"
          backgroundColor="#059669"
          onPress={onExport}
          variant="full"
          icon={<Ionicons name="download-outline" size={20} color="#FFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

/* ---------- Small helpers/components ---------- */

function dayLabel(d: Date, now: Date) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = (today - day) / (1000 * 60 * 60 * 24);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function Chip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        chipStyles.chip,
        active ? chipStyles.chipActive : chipStyles.chipIdle,
      ]}
    >
      {icon ? <View style={{ marginRight: 6 }}>{icon}</View> : null}
      <Text style={[chipStyles.chipText, active ? chipStyles.chipTextActive : chipStyles.chipTextIdle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function SummaryPill({
  color,
  icon,
  label,
  value,
}: {
  color: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={[pillStyles.pill, { borderColor: color, backgroundColor: '#FFFFFF' }]}>
      <View style={pillStyles.left}>
        {icon}
        <Text style={[pillStyles.label, { color }]}>{label}</Text>
      </View>
      <Text style={[pillStyles.value, { color }]}>{value}</Text>
    </View>
  );
}

/* ---------- Styles ---------- */

const MAX_W = 720;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { padding: 16, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MAX_W },

  headerBlock: { marginBottom: 8 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 12, color: '#6B7280', marginTop: 4 },

  // Search + Sort
  searchSortRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    marginBottom: 4,
  },
  searchWrap: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#111827' },
  sortBtn: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  sortText: { fontSize: 13, fontWeight: '600', color: '#111827' },

  // Group headers & rows
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingTop: 8,
    paddingBottom: 6,
  },
  groupTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  groupTotal: { fontSize: 13, fontWeight: '700' },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  rowCenter: { flex: 1, marginLeft: 12 },
  rowTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  rowSub: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  rowAmount: { fontSize: 16, fontWeight: '700' },

  // Custom range
  customBtn: {
    marginTop: 8,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  customBtnText: { color: '#2563EB', fontWeight: '600' },

  // Empty state
  placeholder: {
    padding: 24,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  placeholderText: { color: '#666', fontSize: 16 },

  // Footer summary (non-fixed)
  footerSummary: { marginTop: 16, gap: 8 },

  // Fixed Export bar
  exportBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    backgroundColor: 'transparent',
  },
});

const chipStyles = StyleSheet.create({
  group: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    height: 36,
    borderRadius: 999,
    paddingHorizontal: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipIdle: {
    backgroundColor: '#F3F4F6',
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: { fontSize: 13, fontWeight: '600' },
  chipTextIdle: { color: '#111827' },
  chipTextActive: { color: '#FFFFFF' },
});

const pillStyles = StyleSheet.create({
  pill: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { fontSize: 13, fontWeight: '700' },
  value: { fontSize: 14, fontWeight: '800' },
});
