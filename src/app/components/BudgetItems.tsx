import React from "react";
import { Budgets } from "../type";

interface BudgetItemProps {
    budget: Budgets;
    enableHover? :number;
}

const BudgetItems: React.FC<BudgetItemProps> = ({ budget ,enableHover}) => {
    const transactionCount = budget.transactions ? budget.transactions.length : 0
    const TotalTransaction = budget.transactions ?
        budget.transactions.reduce((sum, transaction) => sum + transaction.amount, 0) : 0

    const remainaingAmount = budget.amount - TotalTransaction
    const prgressValue = TotalTransaction> budget.amount? 100:(TotalTransaction/budget.amount)*100
    const hoverClass = enableHover==1 ? "hover:shadow-x1 hover:boder-accent":""

    return (
        <li key={budget.id} className={`p-4 rounded-xl border-base-300 list-none border-2 ${hoverClass}`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <div className="bg-accent/20 text-xl h-10 w-10 rounded-full 
                    flex justify-center items-center">
                        {budget.emoji}

                    </div>
                    <div className="flex flex-col ml-3">
                        <span className="font-bold text-xl">
                            {budget.name}
                        </span>
                        <span className="text-gray-500 text-sm">
                            {transactionCount} transactions(s)
                        </span>
                    </div>
                    <div className="text-xl font-bold text-accent">
                        {budget.amount}FCFA
                    </div>
                </div>
            </div>
            <div className="flex justify-between items-center mt-4 text-gray-500 text-sm">
                <span>{TotalTransaction} FCFA depensés</span>
                <span>{remainaingAmount} FCFA restants </span>
            </div>
            <div>
                <progress className="progress progress-accent w-full mt-4"
                value={prgressValue} max="100"></progress>
            </div>

        </li>
    )
}

export default BudgetItems