import useTransactions from "./useTransactions";

export default function useBudget() {
  const { transactions, monthlyBudget } = useTransactions();

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const remainingBudget = monthlyBudget - totalExpenses;
  const percentageUsed = monthlyBudget > 0 ? (totalExpenses / monthlyBudget) * 100 : 0;

  return {
    totalIncome,
    totalExpenses,
    remainingBudget,
    percentageUsed,
  };
}