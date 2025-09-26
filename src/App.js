import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Skills from "./Components/Skills/Skills";
import Projects from "./Components/Projects/Projects";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home id="home" />
      <About id="about"/>
      <Skills id="skills"/>
      <Projects id="projects"/>
      <Contact id="contact"/>
      <Footer/>
      
    </div>
  );
}

export default App;
