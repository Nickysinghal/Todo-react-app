import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import Update from './pages/Update'
import PageNotFound from './pages/PageNotFound'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/update/:id' element={<Update/>} />
        <Route path='/*' element={<PageNotFound/>} />
      </Routes>
    </div>
  )
}

export default App
