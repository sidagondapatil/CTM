import axios from "axios";
import React, { useEffect, useState } from "react";
import ShowData from "./ShowData";

let Cart = ()=>{
    let [state, setState] = useState(null)

    useEffect(()=>{
        axios.get("http://localhost:1234/dummy")
        .then(ko=>{
            setState(ko.data)
        })
    },[])

    return <div>
        {
            state == null ? ("") : (state.map((magic)=>{
                return <ShowData max = {magic}></ShowData>
            }))
        }
    </div>
}

export default Cart