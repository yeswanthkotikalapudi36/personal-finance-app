import { useContext, useState } from "react";
import { FinanceContext } from "../context/FinanceContext";
import BudgetCard from "../components/BudgetCard";

export default function Budget() {
  const { budget, setBudget } = useContext(FinanceContext);
  const [value, setValue] = useState(budget);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBudget(Number(value));
  };

  return (
    <div>
      <h1>Budget</h1>

      <BudgetCard budget={budget} />

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3>Set Monthly Budget</h3>
        <input
          className="input"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter monthly budget"
        />
        <button className="primary-btn" type="submit">
          Update Budget
        </button>
      </form>
    </div>
  );
}