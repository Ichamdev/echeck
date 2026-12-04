'use server'

import { prisma } from "../lib/prisma"
import { Budgets,Transaction } from "./type";

export async function ExistUser(email:string | undefined){
    if(!email) return

    try {
        const checkUser= await prisma.user.findUnique({
            where: {
                email: email
            }
        })
        if(!checkUser){
           await prisma.user.create({
                data: {
                    email: email
                }
            })
            console.log("user created")
        }
        else{
            console.log("user already exists")
        }
    } catch (error) {
        return console.log(error)
    }
}

export async function AddBudget(email:string | undefined, budgetName:string, budgetAmount:number,emojie:string){

    const user= await prisma.user.findUnique({
        where: {
            email
        }
    })
    if(!user) return console.log("user not found")
    try {
        await prisma.budget.create({
            data: {
                name: budgetName,
                amount: budgetAmount,
                emoji: emojie,
                userId: user.id
            }
        })
        console.log("budget created")
    } catch (error) {
        return console.log(error)
    }   
}

export async function getBudgetUser(email: string) {
    try {
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                budgets: {
                    include: {
                        transactions: true
                    }
                }
            }
        });

        if (!user) {
            throw new Error("Utilisateur introuvable");
        }

        return user.budgets;

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getTransactionByBudget(budgetId:string){
    try {
        const budget = await prisma.budget.findUnique({
            where:{
                id:budgetId
            },
            include:{
                transactions:true
            }
        })
        if(!budget){
            throw new Error('Budget non trouve')
        }
        return budget
    } catch (error) {
        console.error("Erreur lors de la recuperation du budget")
    }
}

export async function addTransactionByBudget(budgetId:string,
    amount:number,
    description:string,
){
    try {
      const budget = await prisma.budget.findUnique({
        where:{
            id:budgetId
        },
        include :{
            transactions:true
        }
      })
      if(!budget){
        throw new Error("Budget non troube")
      }
      const totalTransaction = budget.transactions.reduce((sum,transaction)=>{
            return sum + transaction.amount
      },0)

      const TotalwithNewTransaction = totalTransaction + amount
      if(TotalwithNewTransaction>budget.amount){
        throw new Error ('le montant est superieur')
      }

      const newTrasaction = await prisma.transaction.create({
        data:{
            amount,
            description,
            emoji:budget.emoji,
            budget: {
                connect:{
                    id:budget.id
                }
            }
        }
      })

    } catch (error) {
        console.error("Erreur lors de la recuperation du budget")
    }
}

export const deleteBudeget = async (budgetId:string)=>{
    try {
        await prisma.transaction.deleteMany({
            where:{budgetId}
        })
        await prisma.budget.delete({
            where:{
                id:budgetId
            }
        })
    } catch (error) {
        throw new Error("Erreur lors de la supression")
        
    }
}

export const deleteTransaction = async (transactionId:string)=>{
    try {
        const transaction = await prisma.transaction.findUnique({
            where: {
                id:transactionId
            }
        })
        if(!transaction){
            throw new Error("Transaction non trouvée")
        }
        await prisma.transaction.delete({
            where:{
                id:transactionId
            }
        })
    } catch (error) {
        throw new Error("Erreur lors de la supression")
        
    }
}


export default function getTransactionByEmailAndPeriod(email:string,period:string){
    try{
        const now = new Date();
        let datelimit

        switch(period){
            case 'last30':
                datelimit=new Date(now)
                datelimit.setDate(now.getDate()-30)
                break
             case 'last90':
                datelimit=new Date(now)
                datelimit.setDate(now.getDate()-90)
                break
             case 'last7':
                datelimit=new Date(now)
                datelimit.setDate(now.getDate()-7)
                break
        default:
            throw new Error("periode invalide ")
              }

            const user = prisma.user.findUnique({
                where:{email},
                include : {
                    budgets:{
                        include:{
                            transactions:{
                                where:{
                                    createdAt:{
                                        gte:datelimit
                                    }
                                },
                                orderBy:{
                                    createdAt:'desc'
                                }
                            }
                        }
                    }
                }
            })
        
            return user
    }catch{
        console.error("Erreur lors de la recuperation")
    }
  }   