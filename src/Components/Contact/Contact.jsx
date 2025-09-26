import React from 'react'
import "./Contact.css"
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Contact = ({ id }) => {
  return (
    <div id={id} className='contact'>
      <h1 className="contact-title">Contact Me</h1> 

      <div className="contact-box">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p>
            I’d love to hear from you! Whether you have a project idea, a question, 
            or just want to connect, feel free to reach out.
          </p>

          <div className="details">
            <FaEnvelope className="icon" />
            <span><strong>Email : </strong> karthikbatta143@gmail.com</span>
          </div>

          <div className="details">
            <FaPhone className="icon" />
            <span><strong>Phone : </strong>91+ 633005221336</span>
          </div>

          <div className="details">
            <FaLocationDot className="icon" />
            <span><strong>Location : </strong>Andhra Pradesh ,East Godavari District, Rangamepta</span>
          </div>
        </div>

        <div className="contact-right">
            <label>Name</label><br/><br/>
            <input type="text"  /><br/><br/>
            <label>Email</label><br/><br/>
            <input type="email"  /><br/><br/>
            <label>Message</label><br/><br/>
            <textarea rows="6" ></textarea><br/><br/>
            <button type='submit'>Send Message</button><br/><br/>
        </div>
      </div>
    </div>
  )
}

export default Contact
