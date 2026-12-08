// src/components/Navbar.jsx

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        ARRONE<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">HOME</a>
        <a href="#work">MY WORK</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
      </div>

      <a href="#contact" className="nav-cta">
        LET'S TALK ↗
      </a>
    </nav>
  )
}

export default Navbar