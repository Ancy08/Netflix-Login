import { BrowserRouter, Routes, Route } from "react-router-dom"
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Fail from "./components/Fail.jsx"
import Success from "./components/Success.jsx"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}></Route>
      <Route path="/success" element={<Success />}></Route>
      <Route path="/fail" element={<Fail />}></Route>
    </Routes>
  </BrowserRouter>
)
