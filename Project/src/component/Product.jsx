import React, { Fragment } from "react";
import JSON from "./dummy.json";
import { useNavigate } from "react-router-dom";
import axios from "axios";


let Product = ()=>{

    let navigate = useNavigate();

    let handleChange = async(value)=>{

        navigate("/cart")
        let {title, images, description, category, price, rating} = value

        let payload = {title, description, category, price, rating, images}

        await axios.post("http://localhost:1234/products", payload)
        

    }

    return <div>
        {
            JSON.products.map((value)=>{

                return <Fragment>
                    <img src={value.images[0]} onClick={()=>handleChange(value)} alt="" width={150} height={150} />
                </Fragment>

            })
        }
    </div>
}

export default Product;