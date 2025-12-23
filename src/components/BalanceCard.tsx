import { useBank } from "../context/BankContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function BalanceCard() {
  const { balance } = useBank();

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">Current Balance</p>
      <h1 className="text-3xl font-bold mt-2">
        {formatCurrency(balance)}
      </h1>
    </div>
  );
}
