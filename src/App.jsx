import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
// import Counter from './components/Counter'
// import Login from './pages/Login'
// import UserInput from './components/UserInput'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Ques from './components/Ques'
import Chatbot from './components/Chatbot'
import Crash from './pages/Crash'
import ErrorBoundry from './components/ErrorBoundry'
const App = () => {
  
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/questions" element={<Ques/>}/>
        <Route path="/chatbot" element={<Chatbot/>}/>
      </Routes>
     
      <div className="flex">
        <Sidebar/>
        <ErrorBoundry>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/students" element={<Students/>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/crash" element={<Crash/>}/>
        </Routes>
       </ErrorBoundry>
       {/* <Counter/> */}
      </div>
<Footer/>
{/* <Login/>
<UserInput/> */}

    </>
  )
}

export default App