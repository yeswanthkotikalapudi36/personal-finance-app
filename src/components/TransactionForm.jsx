import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import useTransactions from "../hooks/useTransactions";
import { categories } from "../utils/constants";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),
  category: yup.string().required("Category is required"),
  date: yup.string().required("Date is required"),
  type: yup.string().oneOf(["income", "expense"]).required("Type is required"),
  notes: yup.string().required("Notes are required"),
  recurring: yup.boolean(),
});

export default function TransactionForm() {
  const navigate = useNavigate();
  const { addTransaction } = useTransactions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: "expense",
      recurring: false,
      date: new Date().toISOString().split("T")[0],
    },
  });

  const onSubmit = (data) => {
    addTransaction(data);
    navigate("/transactions");
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit(onSubmit)}>
      <h2>Add Transaction</h2>

      <input className="input" placeholder="Title" {...register("title")} />
      <p className="error">{errors.title?.message}</p>

      <input className="input" placeholder="Amount" {...register("amount")} />
      <p className="error">{errors.amount?.message}</p>

      <select className="input" {...register("category")}>
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <p className="error">{errors.category?.message}</p>

      <input className="input" type="date" {...register("date")} />
      <p className="error">{errors.date?.message}</p>

      <select className="input" {...register("type")}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <p className="error">{errors.type?.message}</p>

      <textarea className="input" placeholder="Notes" {...register("notes")} />
      <p className="error">{errors.notes?.message}</p>

      <label className="checkbox-row">
        <input type="checkbox" {...register("recurring")} />
        Mark as recurring
      </label>

      <button className="primary-btn" type="submit">
        Save Transaction
      </button>
    </form>
  );
}