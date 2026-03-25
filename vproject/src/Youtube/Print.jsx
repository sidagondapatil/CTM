import React from "react";

let Print = ({jio,dio})=>{
    // console.log(jio);
    
    return(
        <div>
            {
                jio.map((magic)=>{
                    console.log(magic);
                    
                    return <div onClick={()=>{
                        dio(magic.videoUrl)
                    }}>
                            <img src = {magic.thumbnailUrl} height={200} width={200}/>
                        </div>
                })
            }
        </div>
    )
}

export default Print;