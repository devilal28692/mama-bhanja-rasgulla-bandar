import "./Navbar.css";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="logo">
        Mama Bhanja <span> मिठाई </span>
      </div>

     <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
  <li>
  <a href="#home" onClick={() => setMenuOpen(false)}>
    Home
  </a>
</li>

<li>
  <a href="#sweets" onClick={() => setMenuOpen(false)}>
    Sweets
  </a>
</li>

<li>
  <a href="#about" onClick={() => setMenuOpen(false)}>
    About
  </a>
</li>

<li>
  <a href="#contact" onClick={() => setMenuOpen(false)}>
    Contact
  </a>
</li>
</ul>
<button
  className="menu-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? "✕" : "☰"}
</button>

      <button className="nav-button">Order Now</button>
    </nav>
  );
}

export default Navbar;