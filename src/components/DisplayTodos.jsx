import React from 'react'
import TodoItem from './TodoItem'
import { useState } from 'react'

function DisplayTodos({todos, setTodos, darkMode}) {
  const [taskSelected, setTaskSelected] = useState("all")

  const tasks = [
    {label: "all", text: "All"},
    {label: "active", text: "Active"},
    {label: "completed", text: "Completed"}
  ]

  const filteredTodos = todos.filter(todo => {
    if (taskSelected === "active") return !todo.completed
    if (taskSelected === "completed") return todo.completed
    return true
  })

  return (
    <div className='flex flex-col min-h-[70vh]'>
      <ul 
        className={`mt-5 rounded-sm divide-y ${
          darkMode ? "bg-navy-900 divide-navy-850 shadow-2xl" : "bg-white divide-purple-100 shadow-xl shadow-gray-300"
        } transition-all`}
      >
        {filteredTodos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            todos={todos} 
            setTodos={setTodos} 
            darkMode={darkMode} 
          />
        ))}
        
        <footer 
          className={`transition-all ${
            todos.length > 0 
              ? 'px-5 py-3 text-sm font-semibold flex items-center justify-between' 
              : 'hidden'
            } ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}
        >
          <span className={`cursor-pointer transition-all hover:text-blue-400 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {todos.filter(todo => !todo.completed).length} items left
          </span>
          
          <div className='hidden md:flex items-center gap-4'>
            {tasks.map((task, index) => (
              <a
                className={`cursor-pointer transition-all duration-150 ${
                  task.label === taskSelected 
                    ? 'text-blue-500'  // Cor azul quando selecionado (visível em ambos os modos)
                    : darkMode 
                      ? 'text-gray-400 hover:text-gray-200' 
                      : 'text-gray-500 hover:text-gray-700'
                }`} 
                href='#' 
                key={index}
                onClick={(e) => {
                  e.preventDefault()
                  setTaskSelected(task.label)
                }}
              >
                {task.text}
              </a>
            ))}
          </div>
          
          <button
            className={`cursor-pointer transition-all hover:text-blue-400 ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}
            onClick={() => {
              const activeTodos = todos.filter(todo => !todo.completed)
              setTodos(activeTodos)
            }}
          >
            Clear Completed
          </button>
        </footer>
      </ul>
      
      {/* Footer para mobile */}
      <div className={`${
        todos.length > 0 
          ? 'flex' 
          : 'hidden'
      } mx-auto w-full sm:w-[500px] rounded-sm text-sm font-medium px-5 py-3 justify-center gap-5 md:hidden mt-5 ${
        darkMode ? 'bg-navy-900 text-gray-400' : 'bg-white text-gray-500'
      } shadow-xl`}>
        {tasks.map((task, index) => (
          <a
            className={`cursor-pointer transition-all duration-150 ${
              task.label === taskSelected 
                ? 'text-blue-500'  // Cor azul quando selecionado
                : darkMode 
                  ? 'text-gray-400 hover:text-gray-200' 
                  : 'text-gray-500 hover:text-gray-700'
            }`} 
            href='#' 
            key={index}
            onClick={(e) => {
              e.preventDefault()
              setTaskSelected(task.label)
            }}
          >
            {task.text}
          </a>
        ))}
      </div>
      
      <footer className={`w-fit mx-auto mt-auto text-sm font-semibold py-12 bottom-0 ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        Drag and drop to reorder list
      </footer>
    </div>
  )
}

export default DisplayTodos