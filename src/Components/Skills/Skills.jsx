import React from "react";
import "./Skills.css";
import { FaCode, FaServer, FaDatabase, FaTools, FaLaptopCode, FaBrain } from "react-icons/fa";

const Skills = ({ id }) => {
  return (
    <div id={id} className="skills">
      Skills
      <div className="skills-boxes">
        <div className="skills-box">
          <FaCode />
          <h3>Languages</h3>
          <ul>
            <li>Python</li>
            <li>JavaScript</li>
            <li>TypeScript</li>
            <li>Java</li>
          </ul>
        </div>

        <div className="skills-box">
          <FaLaptopCode />
          <h3>Frontend Development</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Bootstrap</li>
          </ul>
        </div>

        <div className="skills-box">
          <FaServer />
          <h3>Backend Development</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
            <li>SQL</li>
            <li>RESTful APIs</li>
          </ul>
        </div>

        <div className="skills-box">
          <FaDatabase />
          <h3>Databases</h3>
          <ul>
            <li>MongoDB</li>
            <li>MySQL</li>
          </ul>
        </div>

        <div className="skills-box">
          <FaTools />
          <h3>Tools & Others</h3>
          <ul>
            <li>VS Code</li>
            <li>Git & GitHub</li>
            <li>Thunder Client</li>
            <li>Postman</li>
            <li>Clerk</li>
            <li>Render & Vercel (Deployment)</li>
          </ul>
        </div>

        <div className="skills-box">
          <FaBrain />
          <h3>Core Concepts</h3>
          <ul>
            <li>OOPs</li>
            <li>DBMS</li>
            <li>DSA (Python)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Skills;
