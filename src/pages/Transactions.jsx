import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import TransactionCard from "../components/TransactionCard";

export default function Transactions() {
  const { transactions, filters, setFilters } = useContext(FinanceContext);
  const [searchTerm, setSearchTerm] = useState("");

  const searchedTransactions = transactions.filter((item) => {
    const text = `${item.title} ${item.category} ${item.notes}`.toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="page-space">
      <div className="section-head">
        <div>
          <h1>Transactions</h1>
          <p className="muted">Search, filter, and manage your transactions easily.</p>
        </div>
      </div>

      <div className="card">
        <div className="filter-grid">
          <input
            className="input search-input"
            type="text"
            placeholder="Search by title, category, or notes"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="input"
            value={filters.type}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, type: e.target.value }))
            }
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="input"
            value={filters.category}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, category: e.target.value }))
            }
          >
            <option value="all">All Categories</option>
            <option value="Salary">Salary</option>
            <option value="Food">Food</option>
            <option value="Utilities">Utilities</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
          </select>
        </div>
      </div>

      <div className="list-grid">
        {searchedTransactions.length === 0 ? (
          <div className="card">
            <p>No transactions found.</p>
          </div>
        ) : (
          searchedTransactions.map((transaction) => (
            <TransactionCard key={transaction.id} transaction={transaction} />
          ))
        )}
      </div>
    </div>
  );
}