import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'
import { Routes, Route } from 'react-router-dom'

// pages
import Home from './pages/Home.jsx'
import Employees from './pages/Employees.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
      <Footer />
    </>
  )
}