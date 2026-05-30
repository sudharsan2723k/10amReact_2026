 import React, { useCallback, useState } from "react";
import TicketBook from "./Components/TicketBook";
import "./App.css";
import ApiCallOne from "./Components/ApiCallOne";
import ExampleTwo from "./Components/ExampleTwo";
import ApiTwoComp from "./Components/ApiTwoComp";
import Form from "./Components/Form";
import Home from "./Components/Home";
import Product from "./Components/Product";
import About from "./Components/About";
import { BrowserRouter,Link,Routes,Route } from "react-router-dom";
import MovieBook from "./Components/MovieBook";



 function App(){
  const [islog,setislog] = useState(true)
  const [names,setnames] = useState()

  const handlelog = () =>{
    setislog(false)
  }
 const handlemultiply = useCallback((no1,no2) =>{
  let a = no1 * no2
  return a
 },[null,null])
  
  
  return(

    <BrowserRouter>
     <div> 
       <h1>Today-{names}</h1>
        {/* <h2>Kingmaker</h2>
      <h3>G</h3> */}
     {/* <ApiCallOne/> */}
      {/* {islog ? <ApiCallOne/> :null} */}
     {/* <ApiTwoComp/> */}
      {/* <Form/>  */}

      {/* <Link to="/">Home</Link>
       <Link to="/Product">Product</Link>
          <Link to="/Contact">About</Link> */}

      {/* <Routes> */}
      {/* <Home/>
     <Product/>
     <About/> */}

      {/* <Route path ="/" element={<Home/>}/>

      <Route path ="/Product" element={<Product/>}/> 

      <Route path ="/Contact"element={<About/>}/>


     </Routes> */}
     <MovieBook name="karuppu" rating="5" setnames={setnames}/>
     <MovieBook name="mankatha" rating="8" setnames={setnames} />
      {/* <button onClick={handlelog}>Logout</button> */}
      {/* <ExampleTwo/> */}

     {/* <TicketBook/> */}
    </div>
    </BrowserRouter>


    
  )
 }

 export default React.memo(App)