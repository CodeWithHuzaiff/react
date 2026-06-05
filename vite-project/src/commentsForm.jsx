import { useState } from "react"
import {useFormik} from "formik"
const validate=values => {
    const errors = {};
    if (!values.username) {
      errors.username = "Username can't be empty!";
    }
    return errors;
}
export default function CommentsForm({addNewComment}){
    // let [formData,setFormData]=useState({
    //     username:"",
    //     remarks:"",
    //     rating:0
    // });
    let formik =useFormik({
        initialValues:{
            username:"",
            remarks:"",
            rating:0
        },
        validate,
        onSubmit:(values)=>{
            alert(JSON.stringify(values, null, 2))
        }
    })
    // let handleInputChange=(event)=>{
    //     setFormData((currData)=>{
    //         return {...currData,[event.target.name]:event.target.value}
    //     })
    // }
    // let handleSubmit=(event)=>{
    //     event.preventDefault();
    //     console.log(formData);
    //     addNewComment(formData)
    //     setFormData({
    //         username:"",
    //         remarks:"",
    //         rating:0
    //     })
    // }
    return(
        <div>
            <h3>Leave a comment</h3>
            <hr />
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">username</label>
                <input 
                    onChange={formik.handleChange} 
                    placeholder="username" 
                    type="text" 
                    name="username" 
                    id="username" 
                    value={formik.values.username}/>
                    {formik.errors.username ? <div> {formik.errors.username}</div> : null}
                <br />
                <br />
                <label htmlFor="remarks">textarea</label>
                <textarea 
                    onChange={formik.handleChange} 
                    placeholder="Add few Remarks" 
                    name="remarks" 
                    id="remarks" 
                    value={formik.values.remarks}></textarea>
                <br />
                <br />
                <label htmlFor="rating">Rating</label>
                <input 
                    onChange={formik.handleChange} 
                    placeholder="" 
                    type="number" 
                    name="rating" 
                    id="rating" 
                    value={formik.values.rating} min={1} max={5}/>
                <br />
                <button type="button">Submit</button>
                
            </form>
        </div>
    )
}