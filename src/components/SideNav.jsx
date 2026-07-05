import { Bookmark, BookMarked, Clapperboard, Home, MagnetIcon, Search, User } from 'lucide-react'
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const SideNav = () => {
  return (
    <div className='bg-black text-white flex flex-col w-[150px] p-5  min-h-screen   items-center'>
      <div className='flex justify-center items-center '>
        <Link to={"#"}>
        
        <Clapperboard className='size-15 text-red-600 '/>
        </Link>
      </div>
      <div className='flex-1 flex items-center justify-center'>
      <ul className='flex flex-col gap-20'>
        <li><NavLink to={'/'} className={({ isActive }) =>
          ` ${isActive
            ? "text-red-500 "
            : " hover:bg-red-500 hover:text-red-500"
          }`
        }>
            <Home />
          </NavLink>
        </li>
        <li><NavLink to={'/search'}  className={({ isActive }) =>
          ` ${isActive
            ? "text-red-500 "
            : " hover:bg-red-500 hover:text-red-500"
          }`
        }>
            <Search />
          </NavLink>
        </li>
        <li><NavLink to={'whishlist'} className={({ isActive }) =>
          ` ${isActive
            ? "text-red-500 "
            : " hover:bg-red-500 hover:text-red-500"
          }`
        }>
            <Bookmark />
          </NavLink>
        </li>
        <li><NavLink to={'/user'}  className={({ isActive }) =>
          ` ${isActive
            ? "text-red-500 "
            : " hover:bg-red-500 hover:text-red-500"
          }`
        }>
            <User />
          </NavLink>
        </li>
      </ul>
      </div>
    </div>
  )
}

export default SideNav
