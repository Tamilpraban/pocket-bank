import { useBank } from "../context/BankContext";

export default function FilterTabs() {
  const { filter, setFilter } = useBank();

  const btn = (key: string, label: string) => (
    <button
      onClick={() => setFilter(key)}
      className={`px-3 py-1 rounded ${
        filter === key ? "bg-blue-600 text-white" : "bg-gray-200"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex gap-2 mb-4">
      {btn("all", "All")}
      {btn("expenses", "Expenses")}
      {btn("income", "Income")}
    </div>
  );
}
