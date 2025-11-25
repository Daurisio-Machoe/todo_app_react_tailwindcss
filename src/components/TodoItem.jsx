import React from 'react'
import { useState } from 'react'
import styles from '../css/todoItem.module.css'

const TodoItem = ({todo, todos, setTodos, darkMode}) => {
  const [isDeleted, setIsDeleted] = useState(false)

  function handleDelete() {
    setIsDeleted(true)
    setTimeout(() => {
      const newTasks = todos.filter(item => item.id !== todo.id)
      setTodos(newTasks)
    }, 300)
  }

  function toggleCompleted() {
    const updatedTodos = todos.map(item => 
      item.id === todo.id 
        ? { ...item, completed: !item.completed }
        : item
    )
    setTodos(updatedTodos)
    console.log(todo.completed)
  }

  return (
    <li 
      className={`flex justify-between items-center px-5 py-4 group ${
        darkMode ? "hover:bg-gray-900" : "hover:bg-purple-50"
      } ${
        isDeleted ? styles.deleted : ""
      } transition-all duration-300`}
    >
      <div className='flex gap-5 items-center'>
        <div 
          className={`${styles.isDone} w-5 h-5 rounded-full border hover:border-blue-300 cursor-pointer transition-all flex items-center justify-center ${
            darkMode ? "border-purple-800" : "border-purple-100"
          } ${
            todo.completed 
              ? 'bg-linear-to-r from-blue-600 to-purple-400 text-white after:opacity-100' 
              : 'after:opacity-0'
          }`}
          onClick={() => toggleCompleted()}
        >
          
        </div>

        <div 
          className={` font-medium transition-colors cursor-pointer ${
            darkMode ? "" : "text-gray-700"
          } ${
            todo.completed ? 'text-gray-500 line-through' : 'text-gray-400'
          }`}
        >
          {todo.text}
        </div>
      </div>
      <button
        onClick={handleDelete}
        className='block md:hidden md:group-hover:block text-purple-600 transition-all duration-300 cursor-pointer'
      >
        ✗
      </button>
    </li>
  )
}

export default TodoItem