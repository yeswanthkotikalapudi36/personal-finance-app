import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import BudgetCard from "../components/BudgetCard";

export default function Dashboard() {
  const { allTransactions, budget } = useContext(FinanceContext);

  const totalIncome = allTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = allTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;
  const recentTransactions = allTransactions.slice(0, 5);

  return (
    <div className="page-space">
      <section className="hero-panel">
        <div>
          <p className="hero-tag">Dashboard</p>
          <h2 className="hero-title">Track income, expenses, and budget in one place.</h2>
          <p className="hero-subtext">
            Stay organized and monitor your money clearly with a clean dashboard.
          </p>
        </div>

        <div className="hero-stat-card">
          <p className="hero-stat-label">This month</p>
          <h3>{allTransactions.length} Transactions</h3>
          <p className="hero-stat-text">Keep your spending under control consistently.</p>
        </div>
      </section>

      <div className="summary-grid">
        <div className="card stat-card">
          <p className="stat-label">Total Income</p>
          <h3 className="income amount-text">₹{totalIncome.toLocaleString()}</h3>
        </div>

        <div className="card stat-card">
          <p className="stat-label">Total Expense</p>
          <h3 className="expense amount-text">₹{totalExpense.toLocaleString()}</h3>
        </div>

        <div className="card stat-card">
          <p className="stat-label">Balance</p>
          <h3 className="balance amount-text">₹{balance.toLocaleString()}</h3>
        </div>

        <div className="card stat-card">
          <p className="stat-label">Budget</p>
          <h3 className="amount-text">₹{budget.toLocaleString()}</h3>
        </div>
      </div>

      <div className="dashboard-grid">
        <BudgetCard budget={budget} />

        <div className="card">
          <div className="section-head">
            <h3>Recent Transactions</h3>
            <span className="pill">{recentTransactions.length} items</span>
          </div>

          {recentTransactions.length === 0 ? (
            <p>No transactions available.</p>
          ) : (
            recentTransactions.map((item) => (
              <div className="recent-row" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <p className="muted">
                    {item.category} • {item.date}
                  </p>
                </div>

                <div className={item.type === "income" ? "income" : "expense"}>
                  {item.type === "income" ? "+" : "-"}₹{item.amount.toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}