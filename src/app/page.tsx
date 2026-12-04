import Image from "next/image";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import Navbar from "./components/Navbar";
import BudgetItems from "./components/BudgetItems";
import budgets from "./data";

export default function Home() {
  return (
    <>
    <Navbar/>
     <div className = " flex items-center justify-center flex-col py-10">
      
      <div>
         <div className="flex flex-col">
           <h1 className="text-4xl font-bold md:text-5xl text-center">Prenez le controle de <br/> vos depenses</h1>
            <p className="py-6 text-gray-800 text-center">Gérez vos finances facilement avec notre application de gestion de dépenses.<br/> Suivez vos dépenses, créez des budgets et atteignez
               vos objectifs financiers en toute simplicité.</p>
            <div className="flex justify-center">
              <Link href="/sign-in" className="btn btn-sm btn-md btn-outline btn-primary ">
                Se connecter
              </Link>
              <Link href="/signup" className="btn btn-sm btn-md btn-outline btn-primary ml-2">
                S'Inscrire
              </Link>
            </div>
               <ul className="grid md:grid-cols-3 gap-4 mt-6 md:min-w-[1200px] ">
          {budgets.map((budget)=>(
            <Link href={""} key={budget.id}>
             <BudgetItems budget={budget} enableHover={1} />
            </Link>

          ))}
         </ul>
         </div>
      </div>
    </div>
    </>
   
  );
}
