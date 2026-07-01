import { useState } from "react"
import {useTodo} from '../contexts'

function TodoForm() {
  const [todo, setTodo] = useState("")
  const {addTodo} = useTodo()

  const add = (e)=>{
    e.preventDefault()

    if (!todo) return

    addTodo({todo, completed: false})

    setTodo("")
  }
  return (
    <form onSubmit={add} className="flex items-center w-full h-20" >
        <input onChange={(e)=>{
          setTodo(e.target.value)
        }} value={todo} className="bg-white/20 outline-0 w-full h-14 text-xl text-gray-900 font-semibold px-4 capitalize rounded-l-xl" type="text" placeholder="Write Todo..." />
        <button className="bg-green-500 w-20 h-14 text-xl text-white font-semibold  rounded-r-xl cursor-pointer hover:bg-green-400" type="submit">Add</button>
    </form>
  )
}

export default TodoForm