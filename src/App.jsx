import {  BrowserRouter, } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import Footer from './components/footer'
import AppRoutes from './components/AppRoutes'

function App() {

  return (
  <BrowserRouter basename='/'>
       <div className="d-flex flex-column min-vh-100">
        <Navbar />

        {/* konten akan memenuhi ruang kosong */}
        <div className="flex-grow-1">
          <AppRoutes />
        </div>

        <Footer />
      </div>
  </BrowserRouter>

  )
}

export default App
