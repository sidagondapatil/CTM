import React, { useState } from 'react'
import JSON from "./Youtube/vedio.json"
import Container from "./Youtube/Container"

export const App = () => {
    let [state,setState] = useState(JSON)

    let [vid,setVideo] = useState(null)

    let handlechange= (url) =>{
      setVideo(url);
    }

  return (
    <div>
        <Container max = {state} eleven={vid} sunny={handlechange}></Container>
    </div>
  )
}

export default App