import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'


const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className=' text-gray-700 mb-10 items-center bg-white shadow-sm relative'>
      <div className='flex items-center justify-between px-8 py-5'>
        <NavLink to="/" className="flex pt-3.5 md:pt-0 items-center mb-5 md:mb-0">
          <span className="text-2xl font-black text-gray-900 dark:text-white select-none">
            TMDB<span className="text-indigo-600">Explorer</span>
          </span>
        </NavLink>

        
        <nav className="md:flex hidden flex-wrap justify-evenly text-xl items-center ml-0 md:ml-8 md:border-l md:pl-8">
          <NavLink to="/" end className="mr-5 font-medium text-gray-600 dark:text-gray-300">
            Home
          </NavLink>
          <NavLink to="/movies" className="mr-5 font-medium text-gray-600 dark:text-gray-300">
            Movies
          </NavLink>
          <NavLink to="/about" className="mr-5 font-medium text-gray-600 dark:text-gray-300">
            About
          </NavLink>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-gray-700 dark:text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 text-white font-bold h-full w-64 bg-indigo-600 dark:bg-gray-900 shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center mt-20 space-y-6 text-lg">
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className="px-3 border-b border-indigo-600 font-medium"
          >
            Home
          </NavLink>
          <NavLink
            to="/movies"
            onClick={() => setMenuOpen(false)}
            className="px-3 border-b border-indigo-600 font-medium"
          >
            Movies
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="px-3 border-b border-indigo-600 font-medium"
          >
            About
          </NavLink>
        </div>
      </div>

      {/* Overlay (background blur when open) */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm md:hidden z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </div>
  )
}

export default NavBar
