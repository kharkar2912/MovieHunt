import React from 'react'
import { NavLink } from 'react-router-dom'

const TopNav = () => {
  return (
    <div className='absolute top-0 z-20 w-full'  >
      <ul className='flex justify-center gap-6 items-center h-25 w-full'>
        <li><NavLink to={'/'} className={({ isActive }) =>
          `px-40 py-2 rounded-full border-2 border-red-500 transition-all duration-300 ${isActive
            ? "bg-red-500 text-white"
            : "bg-transparent text-red-500 hover:bg-red-500 hover:text-white"
          }`
        }>
          Home
        </NavLink></li>
        <li><NavLink to={'/movies'} className={({ isActive }) =>
          `px-40 py-2 rounded-full border-2 border-red-500 transition-all duration-300 ${isActive
            ? "bg-red-500 text-white"
            : "bg-transparent text-red-500 hover:bg-red-500 hover:text-white"
          }`
        }>
          Movies
        </NavLink></li>
        <li><NavLink to={'/tvshow'} className={({ isActive }) =>
          `px-40 py-2 rounded-full border-2 border-red-500 transition-all duration-300 ${isActive
            ? "bg-red-500 text-white"
            : "bg-transparent text-red-500 hover:bg-red-500 hover:text-white"
          }`
        }>
          TV-Shows
        </NavLink></li>
      </ul>
    </div>
  )
}

export default TopNav
