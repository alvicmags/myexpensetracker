// utils/budgetStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export type BudgetPeriod = 'weekly' | 'monthly';
export interface SavedBudget {
  amount: number;
  period: BudgetPeriod;
}

const KEY = '@met:budget:v1';

export async function saveBudget(data: SavedBudget): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export async function getSavedBudget(): Promise<SavedBudget | null> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SavedBudget;
    if (
      typeof parsed?.amount === 'number' &&
      (parsed.period === 'weekly' || parsed.period === 'monthly')
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearBudget(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
