import React from "react";
import doc1 from "../../assets/3.jpg";
import doc2 from "../../assets/4.jpg";
import doc3 from "../../assets/5.jpg";
import { PiAmbulance } from "react-icons/pi";
import { TbBed } from "react-icons/tb";
import { MdBloodtype } from "react-icons/md";
import { BiInjection } from "react-icons/bi";
import "./AboutUs.css";
import { Button } from "react-bootstrap";

function AboutUs() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 col-lg-6">
          <img className="right1" src={doc1} alt="doc1" />
          <img className="left1" src={doc2} alt="doc2" />
          <img className="left2" src={doc3} alt="doc3" />

          <div className="text">
            <h2>20</h2>
            <h6>Year Experience</h6>
          </div>
        </div>

        <div className="col-md-6 col-lg-6">
          <h3>About Us</h3>
          <h2>the great place of medical hospital center</h2>
          <p>
            We provide the special tips and advice’s of heath care treatment and
            high level of best technology involve in the our hospital.
          </p>
          
<div className="row mt-4">
    {/* الخانة الأولى */}
    <div className="col-md-6 mb-3">
        <div className="d-flex align-items-center p-3 border rounded shadow-sm">
            <PiAmbulance className="text-primary fs-3 me-3" />
            <span className="fw-medium text-dark">Emergency Help</span>
        </div>
    </div>

    {/* الخانة الثانية */}
    <div className="col-md-6 mb-3">
        <div className="d-flex align-items-center p-3 border rounded shadow-sm">
            <TbBed className="text-primary fs-3 me-3" />
            <span className="fw-medium text-dark">Qualified Doctors</span>
        </div>
    </div>

    {/* الخانة الثالثة */}
    <div className="col-md-6 mb-3">
        <div className="d-flex align-items-center p-3 border rounded shadow-sm">
            <MdBloodtype className="text-primary fs-3 me-3" />
            <span className="fw-medium text-dark">Best Professionals</span>
        </div>
    </div>

    {/* الخانة الرابعة */}
    <div className="col-md-6 mb-3">
        <div className="d-flex align-items-center p-3 border rounded shadow-sm">
            <BiInjection className="text-primary fs-3 me-3" />
            <span className="fw-medium text-dark">Medical Treatment</span>
        </div>
    </div>
</div>

        </div>
      
      </div>
    </div>
  );
}

export default AboutUs;
