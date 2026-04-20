import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FinanceContext } from "../context/FinanceContext";

export default function AddTransaction() {
  const { addTransaction } = useContext(FinanceContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: "2026-04-01",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction(formData);
    navigate("/transactions");
  };

  return (
    <div>
      <h1>Add Transaction</h1>

      <form className="card form-card" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <select
          className="input"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Food">Food</option>
          <option value="Salary">Salary</option>
          <option value="Utilities">Utilities</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
        </select>

        <select
          className="input"
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          className="input"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <textarea
          className="input"
          name="notes"
          placeholder="Enter notes"
          value={formData.notes}
          onChange={handleChange}
          rows="4"
        />

        <button className="primary-btn" type="submit">
          Save Transaction
        </button>
      </form>
    </div>
  );
}