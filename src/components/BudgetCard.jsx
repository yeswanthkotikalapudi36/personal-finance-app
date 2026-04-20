import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

export default function BudgetCard({ budget }) {
  const { allTransactions } = useContext(FinanceContext);

  const totalExpense = allTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const remaining = budget - totalExpense;
  const percentage = budget > 0 ? (totalExpense / budget) * 100 : 0;

  return (
    <div className="card">
      <h3>Monthly Budget</h3>
      <p className="amount-text">₹{remaining.toLocaleString()}</p>
      <p className="muted">Budget: ₹{budget.toLocaleString()}</p>
      <p className="muted">Spent: ₹{totalExpense.toLocaleString()}</p>

      <div className="progress">
        <div
          className="progress-bar"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>

      <p className="muted">{percentage.toFixed(1)}% used</p>
    </div>
  );
}