import React, { useContext, useState } from "react";

import {AuthContext} from "../Contex/AuthContex"

export default function Login()
{
    const {login} = 
    useContext(AuthContext);
    const [form,setForm]= useState({email:"",password:""});

    const handleSubmit=(e)=>{
        e.preventDefault();

        login("");
    };

    return(
        <div className="flex h-screen justify-center items-center">
            <form onSubmit={handleSubmit}
            className="p-6 bg-white shadow rounded">
                <h2 className="text-xl mb-4">long</h2>
                <input
                className="border p-2 mb-3 w-full" 
                placeholder="Email"
                onChange={(e)=>
                    setForm({...form,email:e.target.value})}
                    />

                <input
                type="password"
                className="border p-2 mb-3 w-full"
                placeholder="Password"
                onChange={(e)=>
                    setForm({...form,password:e.target.value})
                }
                />

                <button className="bg-blue-500 text-white px-4 py-2 w-full">Login</button>
            </form>
        </div>
    );
}