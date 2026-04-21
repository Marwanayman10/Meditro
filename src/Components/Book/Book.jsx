import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import './Book.css'
import {
  faUser,
  faPhone,
  faCalendar,
  faStethoscope,
  faHospital
} from "@fortawesome/free-solid-svg-icons";
import phoneImg from "../../assets/7.png"; // حط صورة هنا

function Book() {
  return (
    <section className="appointment-section">
      <Container>
        <Row className="align-items-center">
          
          {/* الفورم */}
          <Col lg={5}>
            <div className="appointment-box">
              <h3>Book Appointment</h3>

              <Form>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faHospital} className="input-icon" />
                  <Form.Select>
                    <option>Select Department</option>
                    <option>Cardiology</option>
                    <option>Dental</option>
                  </Form.Select>
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faStethoscope} className="input-icon" />
                  <Form.Select>
                    <option>Select Doctor</option>
                    <option>Dr. Ahmed</option>
                    <option>Dr. Sara</option>
                  </Form.Select>
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faUser} className="input-icon" />
                  <Form.Control type="text" placeholder="Your Name" />
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faPhone} className="input-icon" />
                  <Form.Control type="text" placeholder="Phone Numbers" />
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faCalendar} className="input-icon" />
                  <Form.Control type="date" />
                </div>

                <Button className="appointment-btn">
                  Appointment Now
                </Button>

              </Form>
            </div>
          </Col>

          {/* الصورة */}
          <Col lg={7} className="text-center position-relative">
            <div className="circle-bg"></div>
            <img src={phoneImg} alt="appointment" className="appointment-img" />
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Book;