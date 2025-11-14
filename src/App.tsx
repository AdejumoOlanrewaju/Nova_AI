import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Policy from './pages/Policy/Policy'
import Contact from './pages/Contact/Contact'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Navbar />
        <main>
          <Routes>
            <Route  path = "/" element = {<Home/>}/>
            <Route  path = "/about" element = {<About/>}/>
            <Route  path = "/contact" element = {<Contact/>}/>
            <Route  path = "/policy" element = {<Policy/>}/>
          </Routes>
        </main>
        <Footer />
      </Router>
    </>
  )
}

export default App
