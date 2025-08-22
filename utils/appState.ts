export interface Entry {
  id: string;
  type: 'Income' | 'Expense' | 'Debt';
  amount: number;
  category: string;
  date: string;
  notes?: string;
  store?: string;
  source: 'manual' | 'ocr';
  paid?: boolean;
}

export interface AppState {
  userFirstName: string;
  currencyCode: string;
  monthlyBudget: number;
  entriesList: Entry[];
}

let appState: AppState = {
  userFirstName: '',
  currencyCode: 'PHP',
  monthlyBudget: 0,
  entriesList: [],
};

export const getAppState = (): AppState => appState;

export const updateAppState = (updates: Partial<AppState>) => {
  appState = { ...appState, ...updates };
};

export const clearAllData = () => {
  appState = {
    userFirstName: '',
    currencyCode: 'USD',
    monthlyBudget: 0,
    entriesList: [],
  };
};

export const formatMoney = (amount: number, currencyCode: string): string => {
  const symbols: { [key: string]: string } = {
    USD: '$',
    EUR: '€',
    PHP: '₱',
    SGD: 'S$',
    JPY: '¥',
  };
  const symbol = symbols[currencyCode] || '$';
  return `${symbol}${amount.toFixed(2)}`;
};

export const sumIncomeThisMonth = (entries: Entry[], currentTime: Date): number => {
  const month = currentTime.getMonth();
  const year = currentTime.getFullYear();
  return entries
    .filter(entry => {
      const entryDate = new Date(entry.date);
      return entry.type === 'Income' && 
             entryDate.getMonth() === month && 
             entryDate.getFullYear() === year;
    })
    .reduce((sum, entry) => sum + entry.amount, 0);
};

export const sumExpenseThisMonth = (entries: Entry[], currentTime: Date): number => {
  const month = currentTime.getMonth();
  const year = currentTime.getFullYear();
  return entries
    .filter(entry => {
      const entryDate = new Date(entry.date);
      return entry.type === 'Expense' && 
             entryDate.getMonth() === month && 
             entryDate.getFullYear() === year;
    })
    .reduce((sum, entry) => sum + entry.amount, 0);
};

export const calcBalance = (income: number, expense: number): number => {
  return income - expense;
};