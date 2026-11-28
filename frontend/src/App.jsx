import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Agenda from './pages/agenda'

function App() {

  return (
  <>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Agenda/>}></Route>
    <Route path="/agenda" element={<Agenda/>}></Route>
   </Routes>
   </BrowserRouter>
  </>
  )
}

export default App