import { useState } from 'react'
import Form from './form'
import CommentForm from './commentsForm'
import CommentView from './commentsView'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CommentView/>
    </>
  )
}

export default App
