export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
  description: string;
}

export interface Budget {
  categoryId: string;
  amount: number;
}

export interface AppState {
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food & Dining', icon: 'Utensils', color: '#ef4444' },
  { id: '2', name: 'Shopping', icon: 'ShoppingBag', color: '#f59e0b' },
  { id: '3', name: 'Housing', icon: 'Home', color: '#3b82f6' },
  { id: '4', name: 'Transportation', icon: 'Car', color: '#10b981' },
  { id: '5', name: 'Entertainment', icon: 'Film', color: '#8b5cf6' },
  { id: '6', name: 'Health', icon: 'Heart', color: '#ec4899' },
  { id: '7', name: 'Income', icon: 'DollarSign', color: '#22c55e' },
  { id: '8', name: 'Other', icon: 'MoreHorizontal', color: '#64748b' },
];
