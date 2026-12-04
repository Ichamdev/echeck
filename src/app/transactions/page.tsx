"use client"

import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Transaction } from "../type";
import getTransactionByEmailAndPeriod from "../actions";

const Page = () => {
  const { user } = useUser()
  const [transaction, setTransaction] = useState<Transaction[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  const fetchTransaction = async (period: string) => {
    if (user?.primaryEmailAddress?.emailAddress) {
      setLoading(true)
      try {
        const transactionData = await getTransactionByEmailAndPeriod(user?.primaryEmailAddress?.emailAddress, period)
        setTransaction(transactionData)
      } catch (error) {

      }
    }

    useEffect(() => {
      fetchTransaction('last30')
    }, [user?.primaryEmailAddress?.emailAddress])
  }
  return (
    <div>
      {loading ? (
        <div className="overflow-x-auto w-full bg-base-200/35 p-5 rounded-xl">
          chargement ....
        </div>
      ) : transaction.length ===0 ? (
        <div className="flex justify-center items-center h-full">
          <span className="text-gray-500 text-sm"> Aucun transaction a afficher</span>
        </div>
      ) : (
          <ul className="divide-y divide-base-300">
            {transaction.map((t)=>(
              <li>{t.budgetName} </li>
            ))}
          </ul>
      )}
    </div>
  );
};

export default Page;