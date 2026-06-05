import { useState } from "react"

export default function CommentsForm({addNewComment}){
    let [formData,setFormData]=useState({
        username:"",
        remarks:"",
        rating:0
    });
    let handleInputChange=(event)=>{
        setFormData((currData)=>{
            return {...currData,[event.target.name]:event.target.value}
        })
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData);
        addNewComment(formData)
        setFormData({
            username:"",
            remarks:"",
            rating:0
        })
    }
    return(
        <div>
            <h3>Leave a comment</h3>
            <hr />
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">username</label>
                <input 
                    onChange={handleInputChange} 
                    placeholder="username" 
                    type="text" 
                    name="username" 
                    id="username" 
                    value={formData.username}/>
                <br />
                <br />
                <label htmlFor="remarks">textarea</label>
                <textarea 
                    onChange={handleInputChange} 
                    placeholder="Add few Remarks" 
                    name="remarks" 
                    id="remarks" 
                    value={formData.remarks}></textarea>
                <br />
                <br />
                <label htmlFor="rating">Rating</label>
                <input 
                    onChange={handleInputChange} 
                    placeholder="" 
                    type="number" 
                    name="rating" 
                    id="rating" 
                    value={formData.rating} min={1} max={5}/>
                <br />
                <button>Submit</button>
            </form>
        </div>
    )
}