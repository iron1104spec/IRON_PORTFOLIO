
function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        ARRONE<span>.</span>
      </a>

      <nav className="nav-links">
        <a href="#home">HOME</a>
        <a href="#projects">MY WORK</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <a href="#contact" className="nav-cta">
        LET'S TALK ↗
      </a>
    </header>
  );
}

export default Navbar;
