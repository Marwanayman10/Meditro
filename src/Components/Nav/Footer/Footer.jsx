import React from 'react'
import logo from '../../../assets/1.png'
import { RiWhatsappFill } from "react-icons/ri";
import { IoLogoFacebook } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import './Footer.css'
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>

   
    <div className='container'>
        <div className="row">
            <div className="col-md-3 col-sm-6">
                <img src={logo} alt="logo" />
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Provident, numquam pariatur tenetur veniam itaque ad.</p>
                    <div className="footer-contact">
                        <div className="footer-icon">
                            <RiWhatsappFill />
                        </div>
                        <div className="footer-text">
                            <h6>Contact Us</h6>
                            <h5> (+01)300 400 500</h5>
                        </div>
                    </div>
                
            </div>

            <div className="col-md-3 col-sm-6">
                <h2>Quick Links</h2>
                <ul>
                    <li><Link to="/About" onClick={() => window.scrollTo(0, 0)}>About Us</Link></li>
                    <li><Link to="/services" onClick={() => window.scrollTo(0, 0)}>Services</Link></li>
                    <li><Link to="/booking" onClick={() => window.scrollTo(0, 0)}>Booking</Link></li>
                    <li><Link to="/faq" onClick={() => window.scrollTo(0, 0)}>Faq's</Link></li>
                    <li><Link to="/OurTeam" onClick={() => window.scrollTo(0, 0)}>Our Team</Link></li>
                </ul>

            </div>

            <div className="col-md-3 col-sm-6">
                <h2>Our Service</h2>
                <ul>
                    <li><a href="#">Dental Care</a></li>
                    <li><a href="#">Cardiac Clinic</a></li>
                    <li><a href="#">Massege Therapy</a></li>
                    <li><a href="#">Cardiology</a></li>
                    <li><a href="#">Precise Diagnosis</a></li>
                    <li><a href="#">Abmbulance Services</a></li>
                </ul>

            </div>

            <div className="col-md-3 col-sm-6">
                <h2>Subscripe</h2>
                <form>
                    <input type="email" placeholder='Email Address' />
                    <button type='submit'>Subscribe Now</button>
                </form>
            
                
                    <ul className='social'>
                        <li><a href="#"><IoLogoFacebook /></a></li>
                        <li><a href="#"><FaTwitter /></a></li>
                        <li><a href="#"><FaInstagram /></a></li>
                        <li><a href="#"><FaLinkedin /></a></li>
                    </ul>
                
            </div>

        </div>
      
    </div>
<hr />
    <div className="footer-bottom">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-md-12">
                    <span>Copyright © 2026 Design & Developed by ThemeTrades</span>
                </div>
            </div>
        </div>
    </div>

     </footer>
  )
}

export default Footer
