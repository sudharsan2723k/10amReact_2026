import React,{useEffect,useState} from "react";
export default function ApiCallOne() {
    const[data ,setdata] = useState([])
    const[count,setcount] = useState(0)

    const handlefetch = async() =>{
        let res = await fetch('https://fakestoreapi.com/products')
        let fullres = await res.json()
        setdata(fullres)
        console.log("luffy");
        // console.log(fullres);
    }
    useEffect(()=>{
        // handlefetch()
          console.log("Hey Gayu")
        return()=>{
            console.log("Hey King")
        }


    },[count])

    const handleadd = () =>{
        setcount(count+1)
    }
    return(
        <div>
            <h1>{count}</h1>
           <button on onClick={handleadd}>Add</button>
           {/* <button onClick={handlefetch}>CallApi</button> */}
    <div className="prowrap">
           {data.map((da,i) => (
         <div>
            <div className="cardpro">
                 <img src={da.image} height={200} width={200}/>
                  <h1>{da.title}</h1>
                  <h3>{da.price}</h3>
            </div>
         </div>
         ))}
      </div>      

             
        </div>
    );
}