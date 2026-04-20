import { createContext, useContext, useState, useEffect } from "react";

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  // Load transactions from localStorage or use default
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Load budget from localStorage or use default
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget");
    return saved ? JSON.parse(saved) : 10000;
  });

  // Filter state
  const [filters, setFilters] = useState({
    type: "all",
    category: "all",
  });

  // Persist transactions to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Persist budget to localStorage
  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
  }, [budget]);

  // Add a new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      amount: Number(transaction.amount),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Get filtered transactions
  const filteredTransactions = transactions.filter((item) => {
    const typeMatch = filters.type === "all" || item.type === filters.type;
    const categoryMatch = filters.category === "all" || item.category === filters.category;
    return typeMatch && categoryMatch;
  });

  const value = {
    transactions: filteredTransactions,
    allTransactions: transactions,
    budget,
    monthlyBudget: budget,
    setBudget,
    addTransaction,
    filters,
    setFilters,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export { FinanceContext };
