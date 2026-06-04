import { useState } from "react"

export default function Form(){
    let [formData,setFormData]=useState({
        fullName:"Mohammad",
        userName:"@mohammad",
        password:"@1234HU"
    })
    // let changeName=(e)=>{
    //     setFullName(e.target.value)
    // }
    let handleinputChange=(event)=>{
        console.log(event.target.name);
        console.log(event.target.value);
    }
    return(
        <form action="">
            <label htmlFor="fullName">Full Name</label>
            <input 
                placeholder="Enter your Full name" 
                type="text" 
                value={formData.fullName} 
                id="fullName" 
                name="fullName"
                onChange={handleinputChange} 
            />
            <br />
            <br />
            <label htmlFor="userName">UserName</label>
            <input 
                placeholder="Enter your Username"   
                type="text" 
                value={formData.userName} 
                id="userName" 
                onChange={handleinputChange} 
                name="userName"
            />
            <br />
            <br />
            <label htmlFor="password">Password</label>
            <input 
                placeholder="Enter your Password" 
                type="text" 
                value={formData.password} 
                id="password" 
                onChange={handleinputChange} 
                name="password"
            />
            <br />
            <br />
            <button>Submit</button>
        </form>
    )
}