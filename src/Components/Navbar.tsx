import { Link, useLocation } from "react-router-dom";

function Navbar({ overlay = false }: { overlay?: boolean }) {
  const location = useLocation();

  return (
    <header className={`navbar${overlay ? " navbar--overlay" : ""}`}>
      <Link className="logo" to="/">
        TIGER MOTORS
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <Link
          className={location.pathname === "/" ? "active" : ""}
          to="/"
        >
          HOME
        </Link>

        <Link
          className={location.pathname === "/products" ? "active" : ""}
          to="/products"
        >
          PRODUCTS
        </Link>

        <Link
          className={location.pathname === "/blog" ? "active" : ""}
          to="/blog"
        >
          BLOG
        </Link>

        <Link
          className={location.pathname === "/about" ? "active" : ""}
          to="/about"
        >
          ABOUT
        </Link>

        <Link
          className={location.pathname === "/faq" ? "active" : ""}
          to="/faq"
        >
          FAQ
        </Link>

        <Link
          className={location.pathname === "/contact" ? "active" : ""}
          to="/contact"
        >
          CONTACT
        </Link>
      </nav>

      <Link className="appointment-btn" to="/contact">
        <span>JOIN THE MOVEMENT</span>
        <span className="button-arrow">→</span>
      </Link>
    </header>
  );
}

export default Navbar;