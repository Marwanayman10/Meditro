import React from 'react'
import Banner from '../Banner/Banner'
import { faCalendar, faHospital, faPhone, faStethoscope, faUser } from '@fortawesome/free-solid-svg-icons'
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Booking() {
  return (
    <>
    <Banner title='Booking' secTitle='Booking'/>
    <div className="container">
         <Col lg={12}>
            <div className="appointment-box">
              <h3>Book Appointment</h3>

              <Form>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faHospital} className="input-icon" />
                  <Form.Select>
                    <option>Select Department</option>
                    <option>Dentist</option>
                    <option>Chiropractor</option>
                    <option>Cardiologist</option>
                    <option>Orthopedist</option>
                    <option>Neurologist</option>
                    <option>Pediatrician</option>
                  </Form.Select>
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faStethoscope} className="input-icon" />
                  <Form.Select>
                    <option>Select Doctor</option>
                    <option>Dr.Toni Smith</option>
                    <option>Dr.Mahfuz Riad</option>
                    <option>Dr.David Benjamin</option>
                    <option>Dr.Sara Gomez</option>
                    <option>Dr.Christian Gerard</option>
                    <option>Dr.Mahmoud Shaker</option>
                  </Form.Select>
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faUser} className="input-icon" />
                  <Form.Control type="text" placeholder="Your Name" />
                </div>

                <div className="input-group-custom">
                  <FontAwesomeIcon icon={faPhone} className="input-icon" />
                  <Form.Control type="number" placeholder="Phone Numbers" />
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

    </div>

    
      
    </>
  )
}

export default Booking
