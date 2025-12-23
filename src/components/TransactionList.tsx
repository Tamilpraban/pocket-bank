import { useBank } from "../context/BankContext";
import TransactionItem from "./TransactionItem";
import FilterTabs from "./FilterTabs";

export default function TransactionList() {
  const { transactions, filter } = useBank();

  const filtered = transactions.filter((t: any) => {
    if (filter === "all") return true;
    if (filter === "income") return t.type === "credit";
    return t.type === "debit";
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>
      <FilterTabs />
      <div className="space-y-3">
        {filtered.map((txn: any) => (
          <TransactionItem key={txn.id} txn={txn} />
        ))}
      </div>
    </div>
  );
}
