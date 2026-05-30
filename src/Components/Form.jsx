import React,{useState} from 'react'
let count=0
export default function form(){
    count++

    console.log(count);
      const[name,setname]= useState("")

      const handlename = (e) =>{
        console.log(e.target.value);
        setname(e.target.value)
         }
      const[age,setage]= useState("")

       const handleage = (e) =>{
        console.log(e.target.value);
        setage(e.target.value)
      }
    return(
        <div>
            <h1> Student Form</h1>


            <label>Name</label>
            <input onChange={handlename} placeholder ='enter'/>

            <br/>
            <label>Age</label>
             <input onChange={handleage} placeholder ='enter'/>

             <h1> {name}</h1>
             <h2>{age}</h2>

        </div>
    )
}