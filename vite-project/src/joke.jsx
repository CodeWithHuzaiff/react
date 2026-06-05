import { useState,useEffect} from "react"


export default function Joker(){
    const URL="https://official-joke-api.appspot.com/random_joke"
    let [joke,setJoke]=useState({})
    const getNewJoke = async ()=>{
        let response= await fetch(URL)
        let jsonResponce=await response.json()
        setJoke({setup:jsonResponce.setup,punchline:jsonResponce.punchline})
    }
useEffect(()=>{
    async function getFirstJoke() {
        let response= await fetch(URL)
        let jsonResponce=await response.json()
        setJoke({setup:jsonResponce.setup,punchline:jsonResponce.punchline})
    }
    getFirstJoke();   
},[]);
    return(
        <div>
            <h2>Joke: </h2>            <button onClick={getNewJoke}>New Joke</button>
            <h3>{joke.setup}</h3>
            <h3>{joke.punchline}</h3>
        </div>
    )
}