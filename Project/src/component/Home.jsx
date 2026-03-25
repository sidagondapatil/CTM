import React from "react";
import { Link, Outlet } from "react-router-dom";

let Home = ()=>{
    return <div className="home-container">
        <div className="sidebar">
            <ul>
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/login">Login</Link>
            </li>
            <li>
                <Link to="/cart">Cart</Link>
            </li>
            <li>
                <Link to="/product">Product</Link>
            </li>
        </ul>
        </div>

        <div className="content">
            <Outlet>

            </Outlet>
        </div>
    </div>
}

export default Home;