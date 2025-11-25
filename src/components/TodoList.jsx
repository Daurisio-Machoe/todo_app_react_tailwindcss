import React from 'react'
import iconSun from '../assets/icon-sun.svg'
import iconMoon from '../assets/icon-moon.svg'
import Tasks from './Tasks'
import { useEffect, useState } from 'react'



document.body.style.backgroundColor = 'bg-green-500'

const TodoList = ({darkMode, setDarkMode}) => {
 const [color, setColor] = useState('true')

  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);

  
  function handleDarkMode() {
    setTimeout(() => {
        setDarkMode(!darkMode)
    }, 150)
    setTimeout(() => {

      if(darkMode) {
        setColor('hsl(0, 0%, 98%)')
      } else {
        setColor('hsl(235, 21%, 11%)')
      }
    }, 150)
  }

  return (
    <main className='mx-auto w-[90%] sm:w-[500px] -mt-[180px] '>
      <div className='text-white flex justify-between items-center'>
        <span className='text-2xl font-semibold tracking-[3px]'>TODO</span>
        <button
        className='cursor-pointer'
        onClick={(e) => handleDarkMode(e)}>
          <img src={darkMode ? iconSun: iconMoon } alt="icon-mode" />
        </button>
      </div>
      <Tasks darkMode={darkMode}/>
    </main>
  )
}

export default TodoList