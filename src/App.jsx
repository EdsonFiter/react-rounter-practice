import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Contact from './pages/Contact'
import DashBoard from './pages/DashBoard'
import ProtectedRoute from './pages/ProtectedRoute'

function App(){
  
  return(
    <BrowserRouter>
      <Link to='/'>Home</Link>
      <Link to='/contact'>Contact</Link>
      <Link to='/login'>Login</Link>
      

      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/register' element={<Register />} />
        <Route 
          path='/dashboard'
          element={
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          }
          />
      </Routes>
    </BrowserRouter>
  )
}

export default App