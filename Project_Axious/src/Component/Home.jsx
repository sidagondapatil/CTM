import React from "react";
import { Link, Outlet } from "react-router-dom";

let Home = ()=>{
    return(
        <div>
            <ul>
                <li>
                    <Link to = "/">Home Page</Link>
                </li>
                <li>
                    <Link to = "/login">Login Page</Link>
                </li>
                <li>
                    <Link to = "/details">Details Page</Link>
                </li>
            </ul>

            <Outlet></Outlet>
        </div>
    )
}

export default Home;