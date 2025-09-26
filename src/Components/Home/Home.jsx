import React from 'react'
import "./Home.css"
import profile from "../../profile.jpg"
import { ReactTyped } from "react-typed";
import { FaGithub, FaLinkedinIn,FaEnvelope,FaProjectDiagram, FaPhone, FaDownload } from "react-icons/fa";
const Home = ({id}) => {
  return (
    <div  id={id} className='home'>
        <div className="home-container">
            <div className="home-left">
                <img src={profile} alt="logo" />
            </div>
            <div className="home-right">
                <h1>
                  Hi, I'm <span>Karthikeya</span>
                </h1>
               <ReactTyped className='typed-text'
                    strings={[
                        "Full Stack Developer",
                        "UI/UX Designer",
                        "Problem Solver"
                    ]}
                    typeSpeed={60}
                    backSpeed={40}
                    loop
                    /><br/> <br/>
                    <div className='connections'>
                        <a href="https://github.com/karthikeya-143?tab=repositories"><FaGithub/></a>
                        <a href="https://www.linkedin.com/in/karthik-batta-0020992b5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><FaLinkedinIn/></a>
                        <a href=""><FaEnvelope /></a>
                    </div><br/>
                    <br/>
                    <div className="bars">
                        <a href="#projects"><button> <FaProjectDiagram size={22}/>  View Projects</button></a>
                        <a href="#contact"><button style={{background:'#666d77'}}><FaPhone size={22}/> Contact Me</button></a>
                        <a href=""><button style={{background:'green'}}><FaDownload size={22}  /> Download Resume</button></a>
                    </div>
                      
            </div>
        </div>
    </div>
  )
}

export default Home