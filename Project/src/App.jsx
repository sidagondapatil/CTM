import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import  Home  from "./component/Home";
import  Cart  from "./component/Cart";
import  Login  from "./component/Login";
import  Product  from "./component/Product";


let router = createBrowserRouter([
  {
    path:"/",
    element:<Home></Home>,
    children:[
      {
        path:"/cart",
        element:<Cart></Cart>
      },
      {
        path:"/login",
        element:<Login></Login>
      },
      {
        path:"/product",
        element:<Product></Product>
      }
    ]
  }
])

let App=()=>{
  return <div>
    <RouterProvider router={router}></RouterProvider>
  </div>
}
export default App;
