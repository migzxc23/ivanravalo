import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Work from './components/Work'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <nav className="nav">
        <a href="#home" className="nav-logo">MIR</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>

      <footer className="footer">
        © 2026 Mark Ivan Ravalo. All rights reserved.
      </footer>
    </>
  )
}
