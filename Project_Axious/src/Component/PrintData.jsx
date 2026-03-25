import React from "react";
import { Link } from "react-router-dom";

let PrintData = ({name,sub,id})=>{
    return(
        <div>
            <div>{name}</div>
            <div>{sub}</div>

            <Link to = {`/edit/${id}`}>Edit</Link>
        </div>
    )
}

export default PrintData;