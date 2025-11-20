// App.jsx
import './App.css'
import Agency from './Pages/Agency'
import Homepage from './Pages/Homepage'
import Projects from './Pages/Projects'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Stairs from './Components/Comman/Stairs' // adjust path if needed

function App() {
  return (
    <Router>
      <Stairs>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/agence" element={<Agency />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </Stairs>
    </Router>
  )
}

export default App
