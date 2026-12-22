"use client"

import react, { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { BarChart,XAxis,YAxis,Tooltip,Bar, ResponsiveContainer, } from 'recharts';
import { getReachBudgets, getTotalAmount, getTotalTransactionCount,getUserBudgetData } from '../actions';
import { CircleDollarSign, Landmark, PiggyBank } from 'lucide-react';
import Navbar from "../components/Navbar";

const Page = () => {
    const { user } = useUser();
    const [totalAmount, setTotalAmount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [totalCount, setTotalCount] = useState(0);
    const [reachBudgets, setReachBudgets] = useState("0/0");
    const [budgetData, setBudgetData] = useState([]);


    const fetchData = async () => {
        setLoading(true);
        try {
            const email = user?.primaryEmailAddress?.emailAddress as string;
            const amount = await getTotalAmount(email);
            const count = await getTotalTransactionCount(email);
            const data = await getUserBudgetData(email);
            setTotalAmount(amount);
            setTotalCount(count);
            console.log(data)
            setBudgetData(data);
            const reach = await getReachBudgets(email);
            setReachBudgets(reach);
        } catch (error) {
            console.error("Erreur lors de la récupération du montant total :", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user])

    return (
        <div>
            <Navbar/>
            {loading ? <div className="flex justify-center items-center">
                <span className="loading loading-spinner">⏳</span>
            </div>
                : <div>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="border-2 border-base-300 p-4 
            flex justify-between items-center rounded-xl">
                            <div className='flex flex-col'>
                                <span className="text-gray-600 text-sm">Total des transactions</span>
                                <span className="font-bold text-2xl text-accent">{totalAmount !== null ? `${totalAmount} FCFA ` : "N/A"} </span>
                            </div>
                            <CircleDollarSign className="bg-accent w-9 h-9 rounded-full
              p-1 text-white" />
                        </div>
                        <div className="border-2 border-base-300 p-4 
            flex justify-between items-center rounded-xl">
                            <div className='flex flex-col'>
                                <span className="text-gray-600 text-sm">Nombre total de transactions</span>
                                <span className="font-bold text-2xl text-accent">{totalCount !== null ? `${totalCount}` : "N/A"}</span>
                            </div>
                            <PiggyBank className="bg-accent w-9 h-9 rounded-full
              p-1 text-white" />
                        </div>
                        <div className="border-2 border-base-300 p-4 
            flex justify-between items-center rounded-xl">
                            <div className='flex flex-col'>
                                <span className="text-gray-600 text-sm">Budgets atteints</span>
                                <span className="font-bold text-2xl text-accent">{reachBudgets || "N/A"}</span>
                            </div>
                            <Landmark className="bg-accent w-9 h-9 rounded-full
              p-1 text-white" />
                        </div>
                        <div className="w-full mt-4">
                            <div className="w-full h-[450px] border border-base-300 rounded-xl p-4">
                                <ResponsiveContainer width="100%" height="100%" >
                                    <BarChart data={budgetData}>
                                        <XAxis dataKey="budgetName" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar
                                            dataKey="totalBudget"
                                            fill="#8884d8"
                                            name="Budget"
                                        />
                                        <Bar
                                            dataKey="totalTransactionAmount"
                                            fill="#82ca9d"
                                            name="Dépenses"
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                                </div>
                            <div className="ml-4 md:w-1/3"></div>
                        </div>
                    </div>
                </div>}
        </div>
    );
};

export default Page;