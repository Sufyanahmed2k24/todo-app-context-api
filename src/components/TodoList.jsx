import { useState } from "react";
import {useTodo} from "../contexts"
function TodoList({todo}) {

  const [isTodoEditable, setIsTodoEditable] = useState(false)
  const [todoMsg, setTodoMsg] = useState(todo.todo)

  const {updateTodo, deleteTodo, toggleComplete} = useTodo()

  const editTodo = ()=>{
    updateTodo(todo.id, {...todo, todo: todoMsg})
    setIsTodoEditable(false)
  }

  const toggleCompleted = ()=>{
    toggleComplete(todo.id)
  }

  return (
    <div className="w-full h-full">
      <div>
        
        <div className={`rounded-xl flex justify-between px-2 h-16 items-center
          ${todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}
          `}>
          <div className="flex items-center gap-2 p-2 w-full">
            <input 
            checked={todo.completed} 
            onChange={toggleCompleted} 
            type="checkbox"
            />
            
            <input 
            className={`w-full h-10 text-xl font-semibold 
            ${isTodoEditable ? "border-black/25 px-2" : "border-transparent"}  
            ${todo.completed ? "line-through" : ""}
            `}
            type="text" value={todoMsg}
            onChange={(e)=>setTodoMsg(e.target.value)}
            readOnly={!isTodoEditable}
            />
          
          </div>
          
          <div className="flex gap-2 w-40 p-2 items-center">
                <button
              className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50 cursor-pointer"
              onClick={() => {
                  if (todo.completed) return;

                  if (isTodoEditable) {
                      editTodo();
                  } else setIsTodoEditable((prev) => !prev);
              }}
              disabled={todo.completed}
          >
              {isTodoEditable ? "📁" : "✏️"}
          </button>

                <button
              className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 cursor-pointer"
              onClick={() => deleteTodo(todo.id)}
          >
              ❌
          </button>
          </div>
        
        </div>

      </div>
    </div>
  )
}

export default TodoList
