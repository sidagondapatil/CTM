import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

let Login = ()=>{
    let [state, setState] = useState({
        name:"",
        sub:""
    })

    let handleChange = (e)=>{
        let {name, value} = e.target
        setState({...state,[name]:value})
    }

    let {name, sub} = state

    let navigate = useNavigate()

    let handleSubmit = async(e)=>{
        e.preventDefault()
        let payload = {name, sub}

        try{
            await axios.post("http://localhost:1234/users",payload)
        }catch(err){
            console.log(err);
        }

        navigate("/details")
    }


    return(
        <div>
            <form action="" onSubmit = {handleSubmit}>
                <label htmlFor="">Trainer :</label>
                <input type="text" name="name" id="" onChange = {handleChange}/>
                <br /><br />
                
                <label htmlFor="">Subject :</label>
                <input type="text" name="sub" id="" onChange={handleChange}/>
                <br /><br />
                
                <button>Submit</button>
            </form>
        </div>
    )
}

export default Login;