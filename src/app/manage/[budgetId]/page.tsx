"use client"

import { getTransactionByBudget,addTransactionByBudget, deleteBudeget, deleteTransaction } from "@/app/actions";
import BudgetItems from "@/app/components/BudgetItems";
import { Budgets } from "@/app/type";
import React, { useEffect, useState } from "react";
import Notification  from "@/app/components/Notification";
import { Trash } from "lucide-react";
import { redirect } from "next/navigation";


const Page =({params}:{params :Promise<{budgetId:string}>})=>{
    const [budgetId,setBudgetId] = useState<string>("")
    const [budget,setBudget]=useState<Budgets>()
    const [description,setDescription] = useState<string>("")
    const [amount,setAmount] = useState<string>("")
    const [notification,setNotification]=useState<string>("")



    const closeNotification=()=>{
        setNotification("")
    }
    
    const handleAddTransaction = async ()=>{
        if(!amount || !description){
            setNotification("Veuillez remplir tous les champs")
            return;
        }
        try{
            const amountNumber = parseFloat(amount);
            if(isNaN(amountNumber) || amountNumber<=0){
                setNotification("le montant doit etre un nombre positif")
            }
            const newTransaction = await addTransactionByBudget(budgetId,amountNumber,description)
            setNotification("Transaction ajoutée avec succes ")
            fetchBudgetdata(budgetId)
            setAmount("")
            setDescription("")
        }catch{
            setNotification("Vous avez depasse votre budget")
        }
    }


    const fetchBudgetdata = async (budgetId:string)=>{
        try {
            if(budgetId){
                const budgetData = await getTransactionByBudget(budgetId)
                setBudget(budgetData)
            }
        } catch (error) {
            console.error("Erreur budget")
        }
    }

    useEffect(()=>{
        const getId = async ()=>{
            const resolvedParams = await params;
            setBudgetId(resolvedParams.budgetId)
            fetchBudgetdata(resolvedParams.budgetId)
            console.log(budgetId)
        }
        getId()
    },[params])

    const handledeleteBudget = async()=>{
        const confirmed = window.confirm("Etes vous sur de vouloir supprimer ce budget et tout ces transactions associées")
        if(confirmed){
            try {
                await deleteBudeget(budgetId)
            } catch (error) {
                console.error("Erreur lors de la suppression du budget")
            }
            redirect("/budgets")
        }
    }

       const handledeleteTransaction = async(id:string)=>{
        const confirmed = window.confirm("Etes vous sur de vouloir supprimer cette transaction associées")
        if(confirmed){
            try {
                await deleteTransaction(id)
                fetchBudgetdata(budgetId)
                setNotification("depense supprime")
            } catch (error) {
                console.error("Erreur lors de la suppression du budget")
            }
           
        }
    }


    return(
        <div>
         {notification && (
            <Notification message={notification} onClose={closeNotification}/>
          )}
            {budget && (
                <div className="flex md:flex-row flex-col">
                    <div className="md:w-1/3">
                        <BudgetItems budget={budget} enableHover={0}/>
                        <button className="btn mt-4" onClick={()=>handledeleteBudget()}>
                            supprimer le budget
                        </button>
                        <div className="space-y-4 flex flex-col mt-4">
                          <input
                            type="text"
                            id="description"
                            value={description}
                            onChange={(e)=>setDescription(e.target.value)}
                            placeholder="Description"
                            required
                            className="input input-bodered"
                        />  
                          <input
                            type="number"
                            id="amount"
                            value={amount}
                            onChange={(e)=>setAmount(e.target.value)}
                            placeholder="Montant"
                            required
                            className="input input-bodered"
                        />  
                          <button className="btn mt-4" onClick={handleAddTransaction} >
                           Ajouter votre depense 
                        </button>
                        </div>
                    </div>
                    {budget?.transactions && budget.transactions.length>0 ? (
                        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 md:mt-0 mt-4 md:w-2/3 ml-4">
                          <table className="table">
                            {/* head */}
                            <thead>
                              <tr>
                                <th></th>
                                <th>Montant</th>
                                <th>Description</th>
                                <th>Date</th>
                                 <th>Heure</th>
                                <th>Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {budget.transactions.map((transaction)=>( 
                                <tr key={transaction.id} >
                                <td className="text-lg md:text-3xl">{transaction.emoji} </td>
                                <td> <div className="badge badge-accent badge-xs md:badge-sm"> - {transaction.amount} FCFA </div></td>
                                <td>{transaction.description} </td>
                                <td>{transaction.createdAt.toLocaleDateString("fr-FR")} </td>
                              
                                <td>{transaction.createdAt.toLocaleTimeString("fr-FR",{
                                    hour:"2-digit",
                                    minute:"2-digit",
                                    second:"2-digit"
                                })} </td>
                                <td>
                                    <button className="btn btn-sm " onClick={()=>handledeleteTransaction(transaction.id)}>
                                     <Trash className="w-4"/>
                                    </button>
                                 </td>
                              </tr>
                              ))}
                              
                            
                            </tbody>
                          </table>
                        </div>
                        ):(
                        <div className="md:w-2/3 mt-10 md:ml-4 flex items-center justify-center">
                            <span className="text-grey-500 ml-2">aucune transaction</span>
                        </div>
                        )}
                </div>

            )}
        </div>
    )
}

export default Page;