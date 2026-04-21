import React from "react";
import "./Contact.css";
import Banner from "../Banner/Banner";
import { GrMapLocation } from "react-icons/gr";
import { FaRegAddressCard } from "react-icons/fa6";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { IoLogoFacebook } from "react-icons/io";
import { PiPhoneDisconnectBold } from "react-icons/pi";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

function Contact() {
  return (
    <>
      <Banner />

      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <form>
                <div className="form-control">
                  <input type="text" placeholder="Your Name" />
                </div>
                <div className="form-control">
                  <input type="email" placeholder="Email" />
                </div>
                <div className="form-control">
                  <input type="number" placeholder="Phone Number" />
                </div>
                
                <div className="form-control">
                  <input type="text" placeholder="Message" />
                </div>
                <button>Submit</button>
              </form>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="side">
                <div className="overlay">
                  <h3>Contact Us For Any Informations</h3>
                  <li>
                    <GrMapLocation /> Location
                  </li>
                  <hr />
                  <p>2005 Stokes Isle Apt. 896, Venaville 10010, USA</p>
                  <li>
                    <FaRegAddressCard />
                    Email & Phone
                  </li>
                  <hr />
                  <p>marooayman100@gmail.com</p>
                  <p>01020416756</p>
                  <li>
                    <AiOutlineGlobal />
                    Follow Us
                  </li>
                  <hr />
                  <ul>
                    <li>
                      {" "}
                      <RiWhatsappFill />
                    </li>
                    <li>
                      <FaInstagram />
                    </li>
                    <li>
                      <IoLogoFacebook />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="row contact-row">
            <div className="col-md-4 col-lg-4">
              <div className="card1">
                <div className="contact-card">
                  <h4>
                    <PiPhoneDisconnectBold />
                  </h4>
                  <h4>Contact Number</h4>
                  <p>+001 123 456 790</p>
                  <p>+002 3424 44 00</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-lg-4">
              <div className="card2">
                <div className="contact-card">
                  <h4>
                    <MdOutlineMailOutline />
                  </h4>
                  <h4>Email Address</h4>
                  <p>info@yourdomain.com example@support.com</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-lg-4">
              <div className="card3">
                <div className="contact-card">
                  <h4>
                    <FaLocationDot />
                  </h4>
                  <h4>Address</h4>
                  <p>2005 Stokes Isle Apt. 896, Venaville 10010, USA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
