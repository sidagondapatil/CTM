// import React, { Component } from 'react'

// export default class App extends Component {
//   constructor()
//   {
//     super()
//     this.state={count:0}
//   }

// handlechange=()=>{
//     this.setState(
//     {
//       count: this.state.count+1
//     })
// } 
  
//   render() {
//     return (
//       <div>
//         <h1>{this.state.count}</h1>
//         <button onClick={this.handlechange}>Click</button>
//       </div>
//     )
//   }
// }

// ---------------------------
// import React, { Component } from "react";

// export default class App extends Component{
//   constructor(){
//     super()

//     this.state = {
//       count : 0
//     }
//   }

//   handleChange = ()=>{
//     this.setState({
//       count : this.state.count + 1
//     })
//   }

//   componentDidMount = ()=>{
//     document.title  = "React"
//     alert(`I'm working`)
//   }

//   componentDidUpdate = ()=>{
//     document.title = `React ${this.state.count}`
//     alert(`I'm update`)
//   }

//   componentWillUnmount = ()=>{
//     alert(`I'm dead`)
//   }

//   render(){
//     return(
//       <div>
        // <h1>{this.state.count}</h1>
//         <button onClick={this.handleChange}>Click</button>
//       </div>
//     )
//   }
// }

import React, { Component } from "react";

export default class App extends Component{
  constructor(){
    super()

    this.state = {
      delete : true
    }
  }

  render(){
    return(
      <div>
        <button onClick={()=>{this.setState({delete : false})}}>Click</button>
        {
          this.state.delete == false ? null : <User></User>
        }
      </div>
    )
  }
}

class User extends Component{
  componentWillUnmount = ()=>{
    alert(`I have been removed`)
  }

  render(){
    return(
      <div>
        <h1>Sidagonda</h1>
        <h1>Jspiders</h1>
      </div>
    )
  }
}
