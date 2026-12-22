"use client"
import React from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useEffect } from "react";
import { ExistUser } from "@/app/actions";

export default function Navbar() {
    const {isLoaded,isSignedIn,user} = useUser();

    useEffect(()=>{
        if(user?.primaryEmailAddress?.emailAddress){
            ExistUser(user.primaryEmailAddress.emailAddress)
        }
    },[user])
    return (
        <div className="bg-base-200/30 px-5 md:px-[10%] py-4 ">
            {isLoaded &&(
                isSignedIn ? (
                    <div>
                        <div className="flex justify-between items-center">
                            <div className="flex text-2xl items-center font-bold">
                                E<span className="text-accent">.Check</span>
                            </div>
                            <div className="md:flex hidden">
                                <Link href="/dashboard" className="btn ">
                                    Dashbord
                                </Link>
                                 <Link href="/budgets" className="btn mx-4">
                                    Mes budgets
                                </Link>
                                 <Link href="/depenses" className="btn">
                                    Mes transactions
                                </Link>
                            </div>
                            <UserButton/>
                        </div>
                              <div className="md:hidden flex mt-2 justify-center items-center">
                                <Link href="/dashboard" className="btn btn-sm">
                                    Dashbord
                                </Link>
                                 <Link href="/budgets" className="btn mx-4 btn-sm">
                                    Mes budgets
                                </Link>
                                 <Link href="/depenses" className="btn btn-sm">
                                    Mes Transactions
                                </Link>
                            </div>


                    </div>): (
                        <div className="flex items-center justify-between">
                             <div className="flex text-2xl items-center font-bold">
                                E<span className="text-accent">.Check</span>
                            </div>
                            <div className="flex mt-2 justify-center">
                                <Link href="/sign-in" className="btn btn-sm">
                                    Se connecter
                                </Link>
                                 <Link href="/signup" className="btn mx-4 btn-sm">
                                    S'inscrire
                                </Link>
                                 
                            </div>
                        </div>
                    ) )
     
             }
        </div>)
}