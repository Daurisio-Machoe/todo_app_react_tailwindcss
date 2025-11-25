import React from 'react'
import { useState } from 'react'
import DisplayTodos from './DisplayTodos'
import { useEffect } from 'react'

function Tasks({darkMode}) {
  const [value, setValue] = useState("")
  
  // initial state
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("tasks")

      if (savedTodos && savedTodos !== "undefined") {
        return JSON.parse(savedTodos)
      }
      return []
    } catch (error) {
      console.error("Error:", error)
      return []
    }
  })


  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(todos))
    } catch (error) {
      console.error("Error to save on localstorage:", error)
    }
  }, [todos])
  
  function handleKeyUp(e) {
    if(e.key === "Enter" && value.trim()) {
      const newTodo = {
        id: Date.now(), // ID único
        text: value,
        completed: false
      }
      const updatedTodos = [...todos, newTodo]
      setTodos(updatedTodos)
      setValue("")
    }
  }

  return (
    <div className=' w-full rounded-sm'>
      <div className={`w-full px-5 py-3 flex items-center gap-3 mt-8 rounded-md ${darkMode ? " bg-navy-900 text-purple-100": "text-navy-950 bg-white"}`}>
        <div className={`w-5 h-5 rounded-full border  ${darkMode ? "border-purple-800": "border-purple-100"}`} />
        <input
          value={value}
          className=' border-none w-[90%] focus:outline-none' 
          type="text"
          onChange={(e)=> setValue(e.target.value)} 
          onKeyUp={(e) => handleKeyUp(e)}
          placeholder='Create a new todo...' 
        />
      </div>
      <DisplayTodos todos={todos} setTodos={setTodos} darkMode={darkMode} />
    </div>
  )
}

export default Tasks