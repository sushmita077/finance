import { Transaction } from "../types";

export const initialTransactions: Transaction[] = [
  { id: "t1", date: "2026-01-02", amount: 4000, category: "Salary", type: "income", note: "Monthly salary" },
  { id: "t2", date: "2026-01-05", amount: 120, category: "Groceries", type: "expense" },
  { id: "t3", date: "2026-01-11", amount: 60, category: "Transport", type: "expense" },
  { id: "t4", date: "2026-01-15", amount: 250, category: "Freelance", type: "income" },
  { id: "t5", date: "2026-01-21", amount: 90, category: "Utilities", type: "expense" },
  { id: "t6", date: "2026-02-02", amount: 4000, category: "Salary", type: "income" },
  { id: "t7", date: "2026-02-06", amount: 180, category: "Dining", type: "expense" },
  { id: "t8", date: "2026-02-12", amount: 75, category: "Entertainment", type: "expense" },
  { id: "t9", date: "2026-02-18", amount: 400, category: "Investments", type: "income" },
  { id: "t10", date: "2026-02-23", amount: 130, category: "Shopping", type: "expense" },
  { id: "t11", date: "2026-03-01", amount: 4000, category: "Salary", type: "income" },
  { id: "t12", date: "2026-03-07", amount: 140, category: "Groceries", type: "expense" },
  { id: "t13", date: "2026-03-13", amount: 95, category: "Transport", type: "expense" },
  { id: "t14", date: "2026-03-16", amount: 260, category: "Freelance", type: "income" },
  { id: "t15", date: "2026-03-20", amount: 110, category: "Utilities", type: "expense" },
  { id: "t16", date: "2026-03-25", amount: 220, category: "Healthcare", type: "expense" }
];
