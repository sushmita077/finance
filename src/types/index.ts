export type TransactionType = "income" | "expense";
export type UserRole = "admin" | "viewer";
export type ThemeMode = "light" | "dark";
export type SortField = "date" | "amount";
export type SortOrder = "asc" | "desc";

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  note?: string;
}

export interface SummaryStats {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

export interface CategoryBreakdown {
  category: string;
  value: number;
}

export interface BalanceTrendPoint {
  month: string;
  balance: number;
}
