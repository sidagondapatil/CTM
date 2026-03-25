import React from "react";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from "./Component/Home";
import Login from "./Component/Login";
import Details from "./Component/Details";
import EditData from "./Component/EditData";

let router = createBrowserRouter([
  {
    path:"/",
    element:<Home></Home>,
    children:[
      {
        path:"/login",
        element:<Login></Login>
      },
      {
        path:"/details",
        element:<Details></Details>
      },
      {
        path:"/edit/:id",
        element:<EditData></EditData>
      }
    ]
  }
])


let App = ()=>{
  return(
    <div>
      <RouterProvider router = {router}></RouterProvider>
    </div>
  )
}

export default App;