import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

export default function useTransactions() {
  return useContext(FinanceContext);
}