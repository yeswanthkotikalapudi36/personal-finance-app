import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";
import Budget from "./pages/Budget";
import Analytics from "./pages/Analytics";

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="brand-tag">Personal Finance</p>
          <h2 className="brand-title">Smart Expense Tracker</h2>
        </div>

        <nav className="nav-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/transactions">Transactions</NavLink>
          <NavLink to="/transactions/new">Add Transaction</NavLink>
          <NavLink to="/budget">Budget</NavLink>
          <NavLink to="/analytics">Analytics</NavLink>
        </nav>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <div>
            <p className="topbar-label">Career Dashboard Style UI</p>
            <h1 className="topbar-title">Finance Overview</h1>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transactions/new" element={<AddTransaction />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </main>
    </div>
  );
}