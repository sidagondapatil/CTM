import React, { useState } from "react";
import axios from "axios";

let Login = ()=>{

    let [state,setState] = useState({
        name:"",
        password:"",
        gender:"",
        quali:""
    })

    let {name,password,gender,quali} = state

    let handlehange = (e)=>{
        
        let {name, value} = e.target 

        setState({...state,[name]:value})
    }

    // let handleSubmit = (e)=>{

    //     e.preventDefault()

    //     console.log({...state});
        
    // }

    let handleSubmit = async()=>{
        let payload = {name,password,gender,quali}

        try{
            await axios.post("http://localhost:1234/users",payload)
        }catch(err){
            console.log(err);
            
        }
    }


    return <div>
        <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">Name</label>
            <input type="text" name="name" id="" onChange={handlehange}/>

            <label htmlFor="">Password</label>
            <input type="password" name="password" id="" onChange={handlehange}/>

            <label htmlFor="">Gender</label>
            Male<input type="radio" name="gender" value = "Male"id="" onChange={handlehange}/>
            Female<input type="radio" name="gender" value = "Female" id="" onChange={handlehange}/>

            <label htmlFor=""></label>
            <select name="quali" id="" onChange={handlehange}>
                <option value="">Select</option>
                <option value="BE">BE</option>
                <option value="BCA">BCA</option>
                <option value="BSE">BSE</option>
            </select>

            <button>Submit</button>
        </form>
    </div>
}

export default Login;