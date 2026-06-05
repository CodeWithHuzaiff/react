import { useState } from "react"
import CommentsForm from "./commentsForm"

export default function CommentView(){
    let [comments,setComments]=useState([{
        username:"john simth",
        remarks:"Great!",
        rating:5

    }])
    let addNewComment=(comment)=>{
        setComments((currComments)=>[...currComments,comment])
    }
    return(
        <>
            <div>
                <hr />
                <h2>All Comments</h2>
                {comments.map((comment,index)=>(
                    <div key={index}>
                        <span>username : {comment.username}</span>
                        <br />
                        <span>Remarks : {comment.remarks}</span>
                        <br />
                        <span>Rating : {comment.rating}</span>
                        <hr />
                    </div>
                ))}
                <CommentsForm addNewComment={addNewComment}/>
                <hr />
             </div>
        </>
    )
}