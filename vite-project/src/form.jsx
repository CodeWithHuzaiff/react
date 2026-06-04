import { useState } from "react"

export default function Form(){
    let [formData,setFormData]=useState({
        fullName:"",
        userName:"",
        password:""
    })
    // let changeName=(e)=>{
    //     setFullName(e.target.value)
    // }
    let handleinputChange=(event)=>{
        setFormData((currData)=>{
            return{...currData,[event.target.name]:event.target.value}
        })
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName:"",
            userName:"",
            password:""
        })
    }
    return(
        <form onSubmit={handleSubmit}>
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