function Navbar() {
  return (
    <header className="navbar">
      <a className="logo" href="/">
        TIGER MOTORS
      </a>

      <nav className="nav-links">
        <a className="active" href="#home">HOME</a>
        <a href="#products">PRODUCTS</a>
        <a href="#blog">BLOG</a>
        <a href="#about">ABOUT</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <a className="appointment-btn" href="#appointment">
        JOIN THE MOMENT <span>→</span>
      </a>
    </header>
  );
}

export default Navbar;