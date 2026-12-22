

"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Transaction } from "../type";
import TransactionItem from "../components/transactionItem";
import { getTransactionByEmailAndPeriod } from "../actions";
import Navbar from "../components/Navbar";

const Page = () => {
  const { user, isLoaded } = useUser();

  const [transaction, setTransaction] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async (period: string) => {
    const email = user?.primaryEmailAddress?.emailAddress;

    if (!email) {
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const transactionsData = await getTransactionByEmailAndPeriod(
        email,
        period
      );

      setTransaction(transactionsData);
      console.log("Transactions récupérées :", transactionsData);
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
      setTransaction([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoaded) {
       fetchTransactions("last30");
    }
  }, [isLoaded, user?.primaryEmailAddress?.emailAddress]);

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <div className="overflow-x-auto w-full bg-base-200/35 p-5 rounded-xl">
      <Navbar/>

      <div className="flex justify-end mb-5">
    <select
    onChange={(e) => fetchTransactions(e.target.value)}
    className = "input input-bordered input-md">
      defaultValue="last30"
      <option value="last7">Derniers 7 jours</option>
      <option value="last30">Derniers 30 jours</option>
      <option value="last90">Derniers 90 jours</option>
      <option value="last365">Derniers 365 jours</option>
    </select>
      </div>

      {loading ? (
        <div className="flex justify-center items-center">
          Loading...
        </div>
      ) : transaction.length === 0 ? (
        <div className="flex justify-center items-center h-full">
          <span className="text-gray-500 text-sm">
            No transactions found.
          </span>
        </div>
      ) : (
        <ul className="divide-y divide-base-300">
          {transaction.map((txn) => (
            <TransactionItem key={txn.id} transaction={txn} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Page;
