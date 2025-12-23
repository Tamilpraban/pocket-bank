import type { Transaction } from "../types/transaction";
import { formatCurrency } from "../utils/formatCurrency";

export default function TransactionItem({ txn }: { txn: Transaction }) {
  return (
    <div className="flex justify-between items-center border-b pb-2">
      <div>
        <p className="font-medium">{txn.description}</p>
        <p className="text-sm text-gray-500">{txn.date}</p>
      </div>
      <p
        className={`font-semibold ${
          txn.type === "credit" ? "text-green-600" : "text-red-600"
        }`}
      >
        {txn.type === "credit" ? "+" : "-"}
        {formatCurrency(txn.amount)}
      </p>
    </div>
  );
}
