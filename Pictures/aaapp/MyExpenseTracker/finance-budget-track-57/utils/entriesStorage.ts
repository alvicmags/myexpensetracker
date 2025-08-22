// utils/entriesStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export type EntryType = 'Expense' | 'Income' | 'Debt';

export interface Entry {
  id: string;
  type: EntryType;
  amount: number;
  category: string;     // e.g. "🛒 Groceries"
  date: string;         // ISO "YYYY-MM-DD"
  notes?: string;
}

const KEY = '@met:entries:v1';

export async function getEntries(): Promise<Entry[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as Entry[];
    if (Array.isArray(arr)) return arr;
    return [];
  } catch {
    return [];
  }
}

export async function addEntry(e: Entry): Promise<void> {
  const current = await getEntries();
  current.push(e);
  await AsyncStorage.setItem(KEY, JSON.stringify(current));
}

export async function clearEntries(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
