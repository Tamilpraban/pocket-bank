

import { useState } from "react";
import { useBank } from "../context/BankContext";
import type { Transaction } from "../types/transaction";

export default function TransferForm() {
  const { balance, sendMoney } = useBank();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    amount: "",
    date: "",
  });

  const [showToast, setShowToast] = useState(false); // Success toaster

  const handleChange = (field: "name" | "amount" | "date", value: string) => {
    if (field === "name") setName(value);
    else if (field === "amount") setAmount(value);
    else if (field === "date") setDate(value);

    // Clear field error while typing
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = () => {
    let valid = true;
    const trimmedName = name.trim();
    const value = Number(amount);

    const newErrors = { name: "", amount: "", date: "" };

    // Recipient Name validation
    if (!trimmedName) {
      newErrors.name = "Recipient name is required";
      valid = false;
    } else if (trimmedName.length < 3) {
      newErrors.name = "Recipient name must be at least 3 characters";
      valid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
      newErrors.name = "Recipient name can contain only letters";
      valid = false;
    }

    // Amount validation
    if (!amount) {
      newErrors.amount = "Amount is required";
      valid = false;
    } else if (value <= 0) {
      newErrors.amount = "Amount must be greater than zero";
      valid = false;
    } else if (value > balance) {
      newErrors.amount = "Insufficient funds";
      valid = false;
    }

    // Date validation
    if (!date) {
      newErrors.date = "Date is required";
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    setLoading(true);

    setTimeout(() => {
      const txn: Transaction = {
        id: Date.now().toString(),
        date,
        description: trimmedName,
        amount: value,
        type: "debit",
      };
      sendMoney(txn);

      setLoading(false);
      setName("");
      setAmount("");
      setDate("");
      setErrors({ name: "", amount: "", date: "" });

      // ✅ Show success toaster
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000); // Hide after 3 seconds
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow relative">
      <h2 className="text-xl font-semibold mb-4">Send Money</h2>

      {/* Recipient Name */}
      <input
        className={`w-full mb-1 p-2 border rounded ${errors.name ? "border-red-500" : "border-gray-300"}`}
        placeholder="Recipient Name"
        value={name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name}</p>}

      {/* Amount */}
      <input
        type="number"
        className={`w-full mb-1 p-2 border rounded ${errors.amount ? "border-red-500" : "border-gray-300"}`}
        placeholder="Amount"
        value={amount}
        onChange={(e) => handleChange("amount", e.target.value)}
      />
      {errors.amount && <p className="text-red-500 text-sm mb-2">{errors.amount}</p>}

      {/* Date */}
      <input
        type="date"
        className={`w-full mb-1 p-2 border rounded ${errors.date ? "border-red-500" : "border-gray-300"}`}
        value={date}
        onChange={(e) => handleChange("date", e.target.value)}
      />
      {errors.date && <p className="text-red-500 text-sm mb-2">{errors.date}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50 mt-2"
      >
        {loading ? "Sending..." : "Send"}
      </button>

      {/* ✅ Success Toaster */}
      {showToast && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded shadow-lg animate-slide-in">
          Transaction successful!
        </div>
      )}
    </div>
  );
}


