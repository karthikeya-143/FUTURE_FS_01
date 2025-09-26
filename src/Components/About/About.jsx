import React from "react";
import "./About.css";

const About = ({ id }) => {
  return (
    <section id={id} className="about">
      <h1>About Me</h1>
      <p>
        I’m a passionate <strong>Full Stack Developer</strong> with experience in building
        modern and scalable web applications.
      </p>
      <p>
        I specialize in both <strong>frontend</strong> and <strong>backend</strong> development
        to deliver seamless, efficient, and user-friendly digital products.
      </p>
      <p>
        I love solving complex problems and turning ideas into clean,
        functional code.
      </p>
      <p>
        My goal is to keep learning, growing, and contributing to projects
        that make a real-world impact.
      </p>
    </section>
  );
};

export default About;
