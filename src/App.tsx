import BalanceCard from "./components/BalanceCard";
import TransactionList from "./components/TransactionList";
import TransferForm from "./components/TransferForm";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
          Pocket Bank
        </h1>
        <p className="mt-2 text-gray-600 text-base md:text-lg">
          Send money, track transactions, and manage your balance easily
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <BalanceCard />
          <TransferForm />
        </div>
        <TransactionList />
      </div>
    </div>
  );
}
