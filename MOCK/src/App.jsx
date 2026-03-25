// import React, { Component } from "react";
// export default class App extends Component{
//     constructor(){
//         super()

//         this.state={
//             count:0
//         }
//     }

// red=()=>{

//   this.setState({count:this.state.count+1})
//     if(this.state.count == 1)
//     {
//         document.body.style.backgroundColor = "red";
//     }
//     // else if(this.state.count <= 2)
//     // {
//     //    document.body.style.backgroundColor = "green"; 
//     // }
//     // else{
//     //     document.body.style.backgroundColor = "blue";
//     // }
//     this.setState({count:this.state.count-1})
// }

// green=()=>{

//    this.setState({count:this.state.count+2})
//     if(this.state.count == 2)
//     {
//         document.body.style.backgroundColor = "red";
//     }
//     // else if(this.state.count <= 4)
//     // {
//     //    document.body.style.backgroundColor = "green"; 
//     // }
//     // else{
//     //     document.body.style.backgroundColor = "blue";
//     // }
//     this.setState({count:this.state.count-2})
// }
// blue=()=>{

//   this.setState({count:this.state.count+3})
//     if(this.state.count == 3)
//     {
//         document.body.style.backgroundColor = "red";
//     }
//     // else if(this.state.count <= 6)
//     // {
//     //    document.body.style.backgroundColor = "green"; 
//     // }
//     // else{
//     //     document.body.style.backgroundColor = "blue";
//     // }
//     this.setState({count:this.state.count-3})

// }
// render(){
//     return(
//         <div>
//             {/* <h1>{this.state.count}</h1> */}
//             <button onClick={this.red}>Red</button>
//             <button onClick={this.green}>Green</button>
//             <button onClick={this.blue}>Blue</button>
//         </div>
//     )
// }
// }

import React, { useState } from "react";
// import App from "./App.css"

let App = ()=>{
    let [state,setState] = useState("white")

    let handleRed = ()=>{
        let box = document.getElementById("innerBox")
        
        setState("red")
        box.style.backgroundColor = state
        box.textContent = state
    }

    let handleGreen = ()=>{
        let box = document.getElementById("innerBox")

        setState("green")
        box.style.backgroundColor = state
        box.textContent = state
    }

    let handleBlue = ()=>{
        let box = document.getElementById("innerBox")

        setState("blue")
        box.style.backgroundColor = state
        box.textContent = state
    }

    return(
        <div>
            <div id = "box1">
                <div id = "box2">
                    <button onClick={handleRed}></button>
                    <button onClick={handleGreen}></button>
                    <button onClick={handleBlue}></button>
                </div>
                <Box></Box>
            </div>
        </div>
    )
}

export default App;