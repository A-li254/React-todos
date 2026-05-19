import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './auth/Login'
import Register from './auth/Register'
import Home from './pages/Home'

function App() {
  const isLoggedIn = !!localStorage.getItem('user')

  return (
    <Routes>
      <Route path="/" element={isLoggedIn ? <Navigate to="/home" /> : <Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={isLoggedIn ? <Home /> : <Navigate to="/login" />} />
    </Routes>
  )
}

export default App