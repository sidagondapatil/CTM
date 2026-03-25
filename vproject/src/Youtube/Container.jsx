import React from "react";
import VideoPlayr from "./VideoPlayr";
import JSON from "./vedio.json"
import Print from "./Print";

let Container = ({max,eleven,sunny})=>{
    return(
        <div>
            <article>
                <aside>
                    <VideoPlayr leo={eleven}></VideoPlayr>
                </aside>
                <aside>
                    <Print jio={max} dio={sunny}></Print>
                </aside>
            </article>
        </div>
    )
}

export default Container