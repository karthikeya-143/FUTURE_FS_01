import React from "react";
import "./Navbar.css"; // make sure this exists
import { FaStar } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="header">
      <a className="logo">
        <FaStar color="#FFD700" size={28} style={{ marginRight: "8px" }} />
        Karthik's Portfolio.
      </a>
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Navbar;
