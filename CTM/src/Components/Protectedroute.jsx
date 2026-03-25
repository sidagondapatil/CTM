import React, { useContext } from "react";
import {AuthContext} from "../Contex/AuthContex";
import {Navigate} from "react-router-dom";

export default function Protectedroute({children})
{
    const{user}=useContext(AuthContext);

    return user?children:<Navigate to="/login"/>;
}