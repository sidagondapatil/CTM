import React, { Component } from "react";
import ON from "./ON.jpeg"
import OFF from "./OFF.jpeg"

export default class App extends Component{
    constructor(){
        super()

        this.state={
             bulb:OFF
        }
    }

    handleBulbon=()=>{
        this.state({bulb:ON})
    }
    handleBulboff=()=>{
        this.state({bulb:OFF})
    }
    render(){
        return (
            <div>
                <img src = {this.state.bulb} alt="" />
                <br ></br >
                <button onClick={this.handleBulbon}
                 style={{height: '100px',
                    width: '100px',
                    backgroundColor: 'blue',
                    color: 'white'
                 }}>ON</button>
                   <img src = {this.state.bulb} alt="" />
                <br ></br >
                <button onClick={this.handleBulboff}
                 style={{height: '100px',
                    width: '100px',
                    backgroundColor: 'blue',
                    color: 'white'
                 }}>OFF</button>
            </div>
        )
    }
}