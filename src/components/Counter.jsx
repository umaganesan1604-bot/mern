import {useState,useEffect} from "react";
import { Button } from "./ui/button";
function Counter(){
    const [count,setcount]=useState(0);
    function increase(){
      setcount(count+1)
    }
    function decrease(){
        setcount(count-1)
    }
  useEffect(()=>{
    console.log("counter is updated")
  },[count]);
    return (
<>
<h3>Counter App-</h3>
<p>{count}</p>
<Button onClick={increase}>Increase</Button>
<Button onDoubleClick={decrease}>Decrease</Button>
</>
    )
    
}
export default Counter