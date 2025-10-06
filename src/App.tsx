import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Evaluate from './pages/Evaluate'
import Results from './pages/Results'

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <Link to="/" className="brand">Evaluación de Catedráticos</Link>
        <nav className="nav">
          <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Formulario</NavLink>
          <NavLink to="/results" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Resultados</NavLink>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Evaluate/>} />
          <Route path="/results" element={<Results/>} />
        </Routes>
      </main>
      <footer className="footer">
        <small>Proyecto de evaluación anónima • Demo Frontend</small>
      </footer>
    </div>
  )
}

