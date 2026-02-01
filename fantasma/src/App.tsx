import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Preguntas from "./pages/Preguntas"
import Notas from "./pages/Notas"
import Curiosidades from "./pages/Curiosidades"

import "./styles/global.css"

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/preguntas" element={<Preguntas />} />
        <Route path="/notas" element={<Notas />} />
        <Route path="/curiosidades" element={<Curiosidades />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
