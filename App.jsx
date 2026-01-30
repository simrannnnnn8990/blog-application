import {Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Blogs from './pages/Blogs';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Sign_up from './pages/Sign_up';
import Single from './pages/Single';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard'

import { ToastContainer } from "react-toastify";
// import Dashboard from "./pages/Dashboard";
const App = () => {
  return (
    <div className='max-w-7xl mx-auto'>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/blogs' element={<Blogs/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Sign_up/>}/>
      <Route path='/blog/:id' element={<Single/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      
     </Routes>
     <Footer/>
     <ToastContainer />
    </div>
  )
}

export default App
