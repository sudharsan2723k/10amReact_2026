import React ,{ useEffect } from 'react'

export default function ExampleTwo(){
   useEffect(()=>{
      console.log("inside useEffect");
   },[])
    return(

        <div>
           { console.log("inside return")}
            <h1>useEffect</h1>
        </div>
    )
}