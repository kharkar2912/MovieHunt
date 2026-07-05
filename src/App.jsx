import React from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Search from './pages/Search'
import TvShow from './pages/TvShow'
import Whishlist from './pages/Whishlist'
import SideNav from './components/SideNav'
import Layout from './pages/Layout'

const App = () => {
  return (
    <div>
      <Routes>
       <Route element={<Layout />}>
       <Route path='/' element={<Home />} />
       <Route path='/movies' element={<Movies />} />
       <Route path='/search' element={<Search />} />
       <Route path='/tvshow' element={<TvShow />} />
       <Route path='/whishlist' element={<Whishlist />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
