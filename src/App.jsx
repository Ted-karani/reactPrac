import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Admin from './pages/Admin'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  function toggleDarkMode() {
    if (darkMode) {
      setDarkMode(false)
    } else {
      setDarkMode(true)
    }
  }

  let appClassName = 'app'
  if (darkMode) {
    appClassName = 'app dark-mode'
  }

  return (
    <div className={appClassName}>
      <Navbar darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
