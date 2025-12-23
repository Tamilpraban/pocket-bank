import type { Transaction } from "../types/transaction";

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2024-01-10",
    description: "Salary",
    amount: 5000,
    type: "credit",
  },
  {
    id: "2",
    date: "2024-01-12",
    description: "Starbucks",
    amount: 15,
    type: "debit",
  },
  {
    id: "3",
    date: "2024-01-14",
    description: "Groceries",
    amount: 120,
    type: "debit",
  },
];
