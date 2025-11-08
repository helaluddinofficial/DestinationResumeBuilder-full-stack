import { Moon, Sun } from 'lucide-react'
import React from 'react'

const Header = ({isDarkMode,toggleDarkMode,setOpenAuthModal}) => {
  return (
    <div className="container mx-auto px-4 py-4 mb-16">
        <header className="flex justify-between items-center ">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent ">Resume Builder</h2>

          <div className="flex gap-4 justify-between">
            <button
              className="text-sm font-semibold bg-purple-400 rounded-lg px-6 py-2.5 
            hover:bg-pink-500 hover:text-white transition"
              onClick={() => setOpenAuthModal(true)}
            >
              Login / Sign In
            </button>
            <button className={`items-center  ${isDarkMode? "text-blue-500":"text-black"} `}
              onClick={() => toggleDarkMode(isDarkMode ? "dark" : "light")}
            >
              {" "}
              {isDarkMode ? <Sun /> : <Moon />}{" "}
            </button>
          </div>
        </header>
      </div>
  )
}

export default Header
