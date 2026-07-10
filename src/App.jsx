import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import RegService from './components/RegService'
import SearchService from './components/SearchService'
import DeleteService from './components/DeleteService'
import ViewService from './components/ViewService'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<BrowserRouter>
      <Routes>
        <Route path='/' element={<RegService/>}/>
        <Route path='/search' element={<SearchService/>}/>
        <Route path='/delete' element={<DeleteService/>}/>
        <Route path='/view' element={<ViewService/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
