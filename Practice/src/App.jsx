// import React, { Component } from "react";

// export default class App extends Component
// {
//   constructor()
//   { super()
//     this.state = {
//       key:"sid",count:0
//     }
//   }

//   handlechange = ()=>
//   {
//     this.setState({ 
//       count:this.state.count+1
//     })
//   }
//   render()
//   {
//     return(
//       <div>
//         <h1>{this.state.count}</h1>
//         <button onClick={this.handlechange}>click</button>
//       </div>
//     )
//   }

// }
import React from "react";
import Props from "./Props.jsx";

const App = ()=>{
    return(
        <div>
            <Props jspider = {{prathnam:"land"}}></Props>
            {/* <h1>sid</h1> */}
        </div>
    )

}
export default App;