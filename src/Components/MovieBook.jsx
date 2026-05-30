import React from 'react'

export default function MovieBook({name,rating,setnames}){


    const handleclick = () =>{
         setnames("king")

    }
        return(
        <div>
            
            <h1>{name}</h1>
            <h2>{rating}/10</h2>

            <button onClick={handleclick}>send data</button>
            
        </div>
    )
}