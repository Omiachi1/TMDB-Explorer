import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='px-[7%] w-[100%]  dark:bg-gray-900 dark:text-white'>
      <NavBar />
      <Routes>
        <Route path='/' element ={<Home />}/>
        <Route path='/about' element ={<About />}/>
        <Route path='/movies' element ={<Movies  />}/>
        <Route path='/movies/:id' element ={<MovieDetails />}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App