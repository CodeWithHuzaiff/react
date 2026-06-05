import { useState } from 'react'
import Form from './form'
import CommentForm from './commentsForm'
import CommentView from './commentsView'
import Counter from './counter'
import Joker from './joke'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Joker/>
    </>
  )
}

export default App
