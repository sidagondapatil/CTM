import React, { useEffect, useState } from "react";

export default function Navbar()
{
    const [dark,setDark]=useState(false);

    useEffect(() =>{
        document.documentElement.classList.toggle("dark",dark);
    },[dark]);

    return(
        <nav className="p-4 bg-gray-200 dark:bg-gray-800flex justify-between">
            <h1 className="font-bold">Task App</h1>
            <button onClick={()=>setDark(!dark)}>
                {dark?"Light":"Dark"}
            </button>
        </nav>
    );
}