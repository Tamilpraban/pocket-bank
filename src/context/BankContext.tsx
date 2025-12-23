import { createContext, useContext, useState } from "react";
import type { Transaction } from "../types/transaction";
import { mockTransactions } from "../data/mockTransactions";

const BankContext = createContext<any>(null);

export const BankProvider = ({ children }: { children: React.ReactNode }) => {
  const [balance, setBalance] = useState(12500);
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [filter, setFilter] = useState<"all" | "income" | "expenses">("all");

  const sendMoney = (txn: Transaction) => {
    setBalance((prev) => prev - txn.amount);
    setTransactions((prev) => [txn, ...prev]);
  };

  return (
    <BankContext.Provider
      value={{ balance, transactions, filter, setFilter, sendMoney }}
    >
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => useContext(BankContext);
