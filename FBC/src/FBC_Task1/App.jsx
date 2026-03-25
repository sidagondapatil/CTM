// import React, { Component } from 'react'
// import Cart from '../Cart'
import JSON from "./dummy.json"
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <Cart max={JSON}></Cart>
//       </div>
//     )
//   }
// }
import React from 'react'
import { Cart } from './Cart'

export const App = () => {
  return (
    <div>
      <Cart max={JSON}></Cart>
    </div>
  )
}
