import { useState } from 'react'
import Header from "./components/Header"
import TodoList from "./components/TodoList"

function App() {
  const [darkMode, setDarkMode] = useState(false)


  return (
    <main className="">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <TodoList darkMode={darkMode} setDarkMode={setDarkMode} />
    </main>
  )
}

export default App