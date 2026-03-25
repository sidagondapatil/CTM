import React from "react";

let VideoPlay = (props)=>{
    return(
        <div>
            <video src={props.leo} autoPlay controls muted width={300} height={200}></video>
        </div>
    )
}

export default VideoPlay;