import React, { Component } from "react";

export default class App extends Component{
    constructor(){
        super()

        this.state={
            count:0
        }
    }

one=()=>{

    if(this.state.count <= 5)
    {
        document.body.style.backgroundColor = "red";
    }
    else if(this.state.count <= 10)
    {
       document.body.style.backgroundColor = "blue"; 
    }
    else{
        document.body.style.backgroundColor = "yellow";
    }
    this.setState({count:this.state.count+1})
}

two=()=>{

    if(this.state.count <= 5)
    {
        document.body.style.backgroundColor = "red";
    }
    else if(this.state.count <= 10)
    {
       document.body.style.backgroundColor = "blue"; 
    }
    else{
        document.body.style.backgroundColor = "yellow";
    }
    this.setState({count:this.state.count-1})
}
render(){
    return(
        <div>
            <h1>{this.state.count}</h1>
            <button onClick={this.one}>Increment</button>
            <button onClick={this.two}>Decrement</button>
        </div>
    )
}
}