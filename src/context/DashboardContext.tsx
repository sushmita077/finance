import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialTransactions } from "../data/mockData";
import {
  BalanceTrendPoint,
  CategoryBreakdown,
  SortField,
  SortOrder,
  SummaryStats,
  ThemeMode,
  Transaction,
  TransactionType,
  UserRole
} from "../types";
import { monthLabel } from "../utils/format";

interface DashboardContextValue {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  role: UserRole;
  searchQuery: string;
  typeFilter: "all" | TransactionType;
  sortField: SortField;
  sortOrder: SortOrder;
  theme: ThemeMode;
  summary: SummaryStats;
  categoryBreakdown: CategoryBreakdown[];
  balanceTrend: BalanceTrendPoint[];
  highestSpendingCategory: string;
  monthComparison: { currentMonth: number; previousMonth: number };
  setRole: (role: UserRole) => void;
  setSearchQuery: (query: string) => void;
  setTypeFilter: (value: "all" | TransactionType) => void;
  setSortField: (field: SortField) => void;
  setSortOrder: (order: SortOrder) => void;
  toggleTheme: () => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined);

const TRANSACTIONS_STORAGE_KEY = "finance_dashboard_transactions_v1";
const ROLE_STORAGE_KEY = "finance_dashboard_role_v1";
const THEME_STORAGE_KEY = "finance_dashboard_theme_v1";

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const stored = localStorage.getItem(TRANSACTIONS_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Transaction[]) : initialTransactions;
  });
  const [role, setRole] = useState<UserRole>(() => {
    const stored = localStorage.getItem(ROLE_STORAGE_KEY);
    return stored === "admin" || stored === "viewer" ? stored : "viewer";
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "dark" ? "dark" : "light";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | TransactionType>("all");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  useEffect(() => {
    localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(ROLE_STORAGE_KEY, role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.body.dataset.theme = theme;
  }, [theme]);

  const summary = useMemo<SummaryStats>(() => {
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
    return { totalIncome, totalExpenses, totalBalance: totalIncome - totalExpenses };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return [...transactions]
      .filter((t) => (typeFilter === "all" ? true : t.type === typeFilter))
      .filter((t) => {
        if (!query) return true;
        const haystack = `${t.category} ${t.type} ${t.amount} ${t.date} ${t.note ?? ""}`.toLowerCase();
        return haystack.includes(query);
      })
      .sort((a, b) => {
        const mult = sortOrder === "asc" ? 1 : -1;
        if (sortField === "amount") return (a.amount - b.amount) * mult;
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * mult;
      });
  }, [transactions, typeFilter, searchQuery, sortField, sortOrder]);

  const categoryBreakdown = useMemo<CategoryBreakdown[]>(() => {
    const map = new Map<string, number>();
    for (const txn of transactions) {
      if (txn.type !== "expense") continue;
      map.set(txn.category, (map.get(txn.category) ?? 0) + txn.amount);
    }
    return Array.from(map.entries()).map(([category, value]) => ({ category, value }));
  }, [transactions]);

  const balanceTrend = useMemo<BalanceTrendPoint[]>(() => {
    const monthMap = new Map<string, { income: number; expense: number }>();
    for (const txn of transactions) {
      const key = monthLabel(txn.date);
      const current = monthMap.get(key) ?? { income: 0, expense: 0 };
      if (txn.type === "income") current.income += txn.amount;
      else current.expense += txn.amount;
      monthMap.set(key, current);
    }
    return Array.from(monthMap.entries()).map(([month, values]) => ({
      month,
      balance: values.income - values.expense
    }));
  }, [transactions]);

  const highestSpendingCategory = useMemo(() => {
    if (!categoryBreakdown.length) return "N/A";
    return [...categoryBreakdown].sort((a, b) => b.value - a.value)[0].category;
  }, [categoryBreakdown]);

  const monthComparison = useMemo(() => {
    const monthlyExpenseMap = new Map<string, number>();
    for (const txn of transactions) {
      if (txn.type !== "expense") continue;
      const key = txn.date.slice(0, 7);
      monthlyExpenseMap.set(key, (monthlyExpenseMap.get(key) ?? 0) + txn.amount);
    }
    const months = Array.from(monthlyExpenseMap.keys()).sort();
    const current = months[months.length - 1];
    const previous = months[months.length - 2];
    return {
      currentMonth: current ? monthlyExpenseMap.get(current) ?? 0 : 0,
      previousMonth: previous ? monthlyExpenseMap.get(previous) ?? 0 : 0
    };
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...transaction, id: crypto.randomUUID() }, ...prev]);
  };

  const updateTransaction = (id: string, transaction: Omit<Transaction, "id">) => {
    setTransactions((prev) => prev.map((item) => (item.id === id ? { ...transaction, id } : item)));
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const value: DashboardContextValue = {
    transactions,
    filteredTransactions,
    role,
    searchQuery,
    typeFilter,
    sortField,
    sortOrder,
    theme,
    summary,
    categoryBreakdown,
    balanceTrend,
    highestSpendingCategory,
    monthComparison,
    setRole,
    setSearchQuery,
    setTypeFilter,
    setSortField,
    setSortOrder,
    toggleTheme,
    addTransaction,
    updateTransaction,
    deleteTransaction
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used within DashboardProvider");
  return context;
}
