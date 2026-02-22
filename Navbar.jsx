import React from "react";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">Safa Iman</h2>

      <div>

        <a href="#about">About</a>

        <a href="#projects">Projects</a>

        <a href="#contact">Contact</a>

        <a
          href="https://github.com/safaaimaan"
          target="_blank"
        >
          GitHub
        </a>

      </div>

    </nav>
  );
}

export default Navbar;