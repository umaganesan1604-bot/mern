import React from 'react'
import {Link} from 'react-router-dom'

const sidebar = () => {
  return (
    <div className="w-48 h-120 bg-gray-200 p-5 flex flex-col">
      <h2 className="font-bold">Menu</h2>
      
      <Link to="/" className="mt-3 text-blue-500">Dashboard</Link>
      <Link to="/about" className="mt-3 text-brown-500">About</Link>
      <Link to="/students" className="mt-3 text-red-800">Students</Link>
      <Link to="/settings" className="mt-3 text-green-300">Settings</Link>
      <Link to="/crash" className="mt-3 text-pink-500">Crash Test</Link>
      
    </div>
  )
}

export default sidebar
