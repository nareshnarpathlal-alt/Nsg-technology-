import React, { createContext, useContext, useEffect, useState } from 'react';
import { Transaction, Budget, Category, DEFAULT_CATEGORIES } from './types';

// Mock User type to match Firebase Auth User
interface MockUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface FinanceContextType {
  user: MockUser | null;
  loading: boolean;
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  updateBudget: (categoryId: string, amount: number) => Promise<void>;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'moneyflow_data';

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories] = useState<Category[]>(DEFAULT_CATEGORIES);

  // Load initial data from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('moneyflow_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      const { transactions: t, budgets: b } = JSON.parse(savedData);
      setTransactions(t || []);
      setBudgets(b || []);
    }
    setLoading(false);
  }, []);

  // Persist data to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ transactions, budgets }));
    }
  }, [transactions, budgets, loading]);

  const login = async () => {
    const mockUser: MockUser = {
      uid: 'local-user',
      displayName: 'Local User',
      email: 'local@example.com',
      photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=LocalUser`
    };
    setUser(mockUser);
    localStorage.setItem('moneyflow_user', JSON.stringify(mockUser));
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('moneyflow_user');
  };

  const addTransaction = async (t: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: Math.random().toString(36).substring(2, 9)
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = async (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateBudget = async (categoryId: string, amount: number) => {
    setBudgets(prev => {
      const existing = prev.find(b => b.categoryId === categoryId);
      if (existing) {
        return prev.map(b => b.categoryId === categoryId ? { ...b, amount } : b);
      }
      return [...prev, { categoryId, amount }];
    });
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  return (
    <FinanceContext.Provider value={{
      user,
      loading,
      transactions,
      budgets,
      categories,
      addTransaction,
      deleteTransaction,
      updateBudget,
      login,
      logout,
      totalBalance,
      totalIncome,
      totalExpenses
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
