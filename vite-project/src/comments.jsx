import { useState } from "react"

export default function CommentForm(){
    let [formData,setFormData]=useState({
        username:"",
        remarks:"",
        rating:5
    })
    return(
        <div>
            <h3>Leave a comment</h3>
            <form action="">
                <label htmlFor="username">username</label>
                <input placeholder="username" type="text" name="" id="username" value={formData.username}/>
                <br />
                <br />
                <label htmlFor="textarea">textarea</label>
                <textarea name="" id="textarea" value={formData.remarks}>Remarks</textarea>
                <br />
                <br />
                <label htmlFor="rating">rating</label>
                <input placeholder="rating" type="number" name="rating" id="rating" value={formData.rating} min={1} max={5}/>
                <br />
                <button>Submit</button>
            </form>
        </div>
    )
}