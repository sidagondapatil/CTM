import React, { useEffect, useState } from "react";
import axios from "axios";
import PrintData from "./PrintData";

let Details = ()=>{

    let [state, setState] = useState(null)

    useEffect(()=>{
        axios.get("http://localhost:1234/users")
        .then(ko => {
            setState(ko.data) 
        })
    },[])

    return(
        <div>
            {
                state == null ? ("Loading...") : (state.map((magic)=>{
                    return <PrintData {...magic}></PrintData>
                }))
            }
        </div>
    )
}

export default Details;