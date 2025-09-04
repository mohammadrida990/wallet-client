import { API_URL } from "../constants/api";
import { useCallback, useState } from "react";
import { Alert } from "react-native";

// const API_URL = "http://localhost:5001/api";
// const API_URL = "https://wallet-api-j7zs.onrender.com/api";

export const useTransactions = (userId: string) => {
  const [transactions, setTransactions] = useState([]);

  const [summary, setSummary] = useState({
    income: 0,
    balance: 0,
    expense: 0,
  });

  const [isLoading, setIsLoading] = useState(false);

  const fetchTransactions = useCallback(async (userId: string) => {
    try {
      const res = await fetch(`${API_URL}/transactions/${userId}`);

      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    }
  }, []);

  const fetchSummary = useCallback(async (userId: string) => {
    try {
      const res = await fetch(`${API_URL}/transactions/summary/${userId}`);

      const data = await res.json();
      setSummary(data);
    } catch (error) {
      console.error("Failed to fetch summary:", error);
    }
  }, []);

  const loadData = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);

    try {
      await Promise.all([fetchTransactions(userId), fetchSummary(userId)]);
    } catch (error) {
      console.error("Failed to fetch summary:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchSummary, fetchTransactions, userId]);

  const deleteTransaction = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/transactions/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete transaction");
      }

      loadData();

      Alert.alert("Success", "Transaction deleted successfully");
    } catch (error: any) {
      console.error("Error deleting transaction:", error);
      Alert.alert("Error", error?.message || "Failed to delete transaction");
    }
  };

  return {
    transactions,
    summary,
    isLoading,
    loadData,
    deleteTransaction,
  };
};
