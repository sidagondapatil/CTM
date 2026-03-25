import React, { useState } from 'react'


export const App = () => {
    let [state,setstate]=useState("JAVA SCRIPT")

    let handlechange=()=>{
        setstate("react js")
    }

  return (
    <div>
        <h1>{state}</h1>
        <button onClick={handlechange}>click</button>
    </div>
  )
}

export default App