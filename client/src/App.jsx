import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      {/* Navbar */}
      <Navbar />
      {/* main content */}
      
      <div className="w-screen bg-gray-50">
        <Outlet />
      </div>
   
      {/* footer */}
      <Footer />
    </div>
  )
}

export default App