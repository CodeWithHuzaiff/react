import { useState,useEffect } from "react"

export default function Counter(){
    let [count,setCount]=useState(0)
    let incCount=()=>{
        setCount((prevCount)=>prevCount+1)
    }
    let onChange=()=>{
        console.log("useEffect Triggered!")
    }
    useEffect(onChange);
    return(
        <div>
            <p>Count = {count}</p>
            <button onClick={incCount}>+1</button>
        </div>
    )
}