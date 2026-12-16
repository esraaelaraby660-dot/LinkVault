import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthEmailContext= createContext();

export function AuthEmailProvider ({children}){
  const [email, setEmail]= useState(()=>{
    return localStorage.getItem("email_key")|| "";
  });
  useEffect(()=>{
      if(email)
    {
      localStorage.setItem("email_key",email);
    }
    else{
        localStorage.removeItem("email_key");
    }
  },[email]);
  return(
    <AuthEmailContext.Provider value={{email, setEmail}}>
        {children}
    </AuthEmailContext.Provider>
  )
}
