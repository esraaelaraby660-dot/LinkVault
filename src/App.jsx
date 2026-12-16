import { BrowserRouter } from "react-router-dom";
import AppRouter from "./Routes/AppRouter";
import { FaRegSun } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { FaRegMoon } from "react-icons/fa";
import { AuthEmailProvider } from "./context/emailContext";
import { Toaster } from "react-hot-toast";
export default function App() {
  const [isDark, setIsDark]= useState(false);
  useEffect(()=>{
    if(isDark)
    {
      document.documentElement.classList.add("dark");
    }
    else
    {
      document.documentElement.classList.remove("dark");

    }
  },[isDark])
  return (
    <div className="min-h-screen w-full">
      <BrowserRouter>
      <button className="bg-black border border-cyan-500 p-2 rounded-xl fixed m-4" onClick={()=>setIsDark(!isDark)}>{ isDark?  <FaRegMoon className="text-white"/>: <FaRegSun className="text-yellow-300" />}</button>
      <Toaster position="top-center" reverseOrder={false} />
      <AuthEmailProvider>
      <AppRouter/>
      </AuthEmailProvider>
      </BrowserRouter>
    </div>
  )
}
