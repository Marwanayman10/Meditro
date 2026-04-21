import React from 'react'
import { Container, Navbar, NavDropdown ,Nav} from 'react-bootstrap';
import { IoIosSearch } from "react-icons/io";
import { FaSquarePhone } from "react-icons/fa6";
import Button from 'react-bootstrap/Button';
import './Nav.css';
import logo from '../../assets/1.png'
import { FaLongArrowAltLeft } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Navbars() {
  return (
     <Navbar expand="lg"> 
      <Container>
        <Navbar.Brand href="#home"><img src={logo} title='logo'/></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className='active'>Home</Nav.Link>

            <NavDropdown title="Pages" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to={"/about"}>About us</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2" as={Link} to={"/OurTeam"}>
                Our Team
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3" as={Link} to={"/faq"}>
                FAQ'S
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.4" as={Link} to={"/booking"}>
                Booking
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.5" as={Link} to={"/error"}>
                Error 404
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.6" as={Link} to={"/login"}>Login / Register</NavDropdown.Item>
            
            </NavDropdown>

            <NavDropdown title="Services" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1" as={Link} to={"/services"}>
                Service
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2" as={Link} to={"/service-detail"}>
                Service Detail
              </NavDropdown.Item>
            
            </NavDropdown>

            <NavDropdown title="Blog" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Blog</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Blog Detail
              </NavDropdown.Item>
            
            </NavDropdown>
            <Nav.Link  as={Link} to="/contact">Contact Us</Nav.Link>
            <Nav.Link className='icon' href="#home"> <IoIosSearch /></Nav.Link>
            <Nav.Link className='phone' href="#home"> <FaSquarePhone /> (+01)300 400 500</Nav.Link>
            <Button className='btn' variant="primary">Contact Us <span> <FaLongArrowAltLeft /> </span></Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
  
}

export default Navbars;
