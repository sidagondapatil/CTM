import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({Children}) =>{
    const [user,setUser] = useState(null);

    useEffect(() =>{
        const token= localStorage.getItem("token");
    },[]);

    const login = (token)=>{
        localStorage.setItem("token",token);
        setUser({token});
    };

    const logout = () =>{
        localStorage.removeItem("token");
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user,login,logout}}>{Children}</AuthContext.Provider>
    );
};

