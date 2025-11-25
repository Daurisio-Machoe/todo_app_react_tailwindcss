import React from 'react'

const Header = ({darkMode}) => {
  return (
    <header className={`bg-cover w-full h-60 ${darkMode ? 'bg-[url(assets/bg-desktop-dark.jpg)]': 'bg-[url(assets/bg-desktop-light.jpg)]'} transition-all`}>
    </header>
  )
}

export default Header