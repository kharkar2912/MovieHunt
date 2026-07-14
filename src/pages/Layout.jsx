import React from 'react'
import { Outlet } from 'react-router-dom'
import SideNav from '../components/SideNav'
import TopNav from '../components/TopNav'

const Layout = () => {
  return (
    <div className='flex min-h-screen'>
        <SideNav/>
      
     <div className='w-full  relative'>
      <TopNav />
      <Outlet className="absolute top-5"/>
     </div>
    </div>
  )
}

export default Layout
