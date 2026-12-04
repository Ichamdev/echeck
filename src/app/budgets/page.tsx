"use client"

import React,{useEffect, useState} from "react";
import Navbar from "../components/Navbar";
import { useUser } from "@clerk/nextjs";
import EmojiPicker from "emoji-picker-react";
import { AddBudget,getBudgetUser } from "../actions";
import Notification  from "../components/Notification";
import { Budgets } from "../type";
import Link from "next/link";
  import BudgetItems from "../components/BudgetItems";
import { Landmark } from "lucide-react";




export default function BudgetsPage() {
    const {user}=useUser()
    const[budgetName,setBudgetName]=useState<string>("")
    const[budgetAmount,setBudgetAmount]=useState<string>("")
    const [showEmojiPicker,setShowEmojiPicker]=useState<boolean>(false)
    const [selectedEmoji,setSelectedEmoji]=useState<string>("")
    const [notification,setNotification]=useState<string>("")
    const [budgets,setBudgets]=useState<Budgets[]>([])

    const closeNotification=()=>{
        setNotification("")
    }




    const handleEmojiClick=(emojiObject:{emoji: string})=>{
        setSelectedEmoji(emojiObject.emoji)
        setShowEmojiPicker(false)
    }

    const handleAddBudget = async()=>{
      try{
        const amount =parseFloat(budgetAmount)
        if(isNaN(amount) || amount <= 0){
          throw new Error("Montant invalide. Veuillez entrer un nombre positif.");
        }
        await AddBudget(user?.primaryEmailAddress?.emailAddress as string, budgetName, amount, selectedEmoji)
         await fetchBudgets()
        const modal = document.getElementById('my_modal_2') as HTMLDialogElement;
        if(modal){
          modal.close()
        }
        setNotification("Budget ajouté avec succès !")
        setBudgetName("")
        setBudgetAmount("")
        setSelectedEmoji("")
       
        
      }catch(error){
        setNotification("Erreur lors de l'ajout du budget. Veuillez réessayer.")
      }
    }

    const fetchBudgets=async()=>{
      if(user?.primaryEmailAddress?.emailAddress){
        try{
            const userBudget= await getBudgetUser(user?.primaryEmailAddress?.emailAddress)
            setBudgets(userBudget)
        }catch{
          console.log("echec")
          setNotification("Erreur lors de la récupération des budgets. Veuillez réessayer.")
        }
      }
    }


    useEffect(()=>{
      fetchBudgets()
    },[user?.primaryEmailAddress?.emailAddress])



    return (
        <div>

          {notification && (
            <Notification message={notification} onClose={closeNotification}/>
          )}
            <Navbar/>

{/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="btn" onClick={()=>(document.getElementById('my_modal_2' )as HTMLDialogElement).showModal()}>
  Nouveau budget
  <Landmark className="w'4" />
  </button>
<dialog id="my_modal_2" className="modal">
      <button
        className="btn btn-sm btn-circle btn-ghost"
        onClick={() => {
          (document.getElementById("my_modal_2") as HTMLDialogElement).close();
        }}
      >
        ✕
      </button>
  <div className="modal-box">
    <h3 className="font-bold text-lg">Création d'un budget</h3>
    <p className="py-4">Premet de controller ces depenses facilement</p>
      <div className="w-full flex flex-col">
       <input 
         type="text"
         value={budgetName}
          placeholder="Nom du budget"
           onChange={(e)=>setBudgetName(e.target.value)}
           className="input input-bordered mb-3"
         required />
          <input 
         type="number"
         value={budgetAmount}
          placeholder="Montant"
           onChange={(e)=>setBudgetAmount(e.target.value)}
           className="input input-bordered mb-3"
         required />
        <button className="btn mb-3" onClick={()=>setShowEmojiPicker(!showEmojiPicker)}>
          {selectedEmoji || "selectionnez un emoji"}
          </button>

         {showEmojiPicker && (
          <EmojiPicker onEmojiClick={handleEmojiClick}/>
         )}  
       

         <button className="btn" onClick={handleAddBudget} >
          Ajouter Budget
         </button>

      </div>

  </div>
</dialog>
         <ul className="grid md:grid-cols-3 gap-4 mt-4">
          {budgets.map((budget)=>(
            <Link href={`/manage/${budget.id}`} key={budget.id}>
             <BudgetItems budget={budget} enableHover={1} />
            </Link>

          ))}
         </ul>
    

        </div>
    )
}