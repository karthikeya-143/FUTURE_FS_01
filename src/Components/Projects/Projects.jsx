import React from 'react'
import "./Projects.css"
import thinkboard from "../../thinkboard.png"
import ecommerce from "../../ecommerce.png"
import { FaGithub,FaExternalLinkAlt } from 'react-icons/fa'

const Projects = ({id}) => {
  return (
    <div id={id} className='projects'>
        Projects
    <div className="project-boxes">
        <div className="project-box">
          <img src={thinkboard} alt=""  />
          <h6>Think Board</h6><br/>
          <p>ThinkBoard is a personal idea and notes management application built with the MERN stack (MongoDB, Express, React, Node.js).
It acts like a digital diary where users can quickly capture thoughts, jot down daily notes, and organize their ideas in one place.</p>
          <div className="items">
            <span className="item">React Js</span>
            <span className="item">Node Js</span>
            <span className="item">Express Js</span>
            <span className="item">MongoDB</span>
            <span className="item">Daisyui</span>
            <span className="item">React-Hot-Toast</span>
            <span className="item">Lucide-React</span>
            
          </div>
          <a href="https://github.com/karthikeya-143/Think-Board">
  <FaGithub size={32} color="#666" />Code
</a>
<a href="">
  <FaExternalLinkAlt size={32} color="#666" />Live Demo
</a>
        </div>
        <div className="project-box">   
          <img src={ecommerce} alt=""  />
          <h6>E-commerce</h6>
          <p>Shopsy is a full-stack E-Commerce application built using the MERN stack (MongoDB, Express, React, Node.js).
It provides a seamless shopping experience for users with features similar to real online stores.</p>
<div className="items">
            <span className="item">React Js</span>
            <span className="item">Node Js</span>
            <span className="item">Express Js</span>
            <span className="item">MongoDB</span>
            <span className="item">JWT</span>
            <span className="item">React-Hot-Toast</span>
            <span className="item">Lucide-React</span>
          </div>
            <a href="https://github.com/karthikeya-143/Think-Board" ><FaGithub size={32} color="#666" />Code</a>
            <a href=""><FaExternalLinkAlt size={32} color="#666" />Live Demo</a>
        </div>
        {/* <div className="project-box">   
        </div> */}
        </div></div>
  )
}

export default Projects