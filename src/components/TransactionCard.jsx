import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

export default function TransactionCard({ transaction }) {
  const { deleteTransaction } = useContext(FinanceContext);

  return (
    <div className="card transaction-card">
      <div>
        <h3>{transaction.title}</h3>
        <p className="muted">
          {transaction.category} • {transaction.date}
        </p>
        <p>{transaction.notes}</p>
      </div>

      <div className="transaction-right">
        <p className={transaction.type === "income" ? "income" : "expense"}>
          {transaction.type === "income" ? "+" : "-"}₹
          {transaction.amount.toLocaleString()}
        </p>
        <button
          className="delete-btn"
          onClick={() => deleteTransaction(transaction.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}