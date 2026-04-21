import React from 'react';
import { Form, Button } from 'react-bootstrap';
import './Login.css'; 
import logo from '../../assets/1.png';

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        
        {/* Logo Section */}
        <div className="logo-section d-flex align-items-center justify-content-center mb-4">
        
         <img src={logo} alt="logo" />
        </div>

        <Form>
          {/* Inputs */}
          <Form.Control  type="text" placeholder="Username" />
          <Form.Control type="password" placeholder="Password" />

          {/* Login Action */}
          <Button className="w-100 btn-login shadow-sm">
            login
          </Button>

          <a href="#forgot" className="forgot-link">Forgot Password</a>

          <p className="register-text">Don't have any account?</p>

          {/* Register Action */}
          <Button className="w-100 btn-register shadow-sm">
            Register
          </Button>
        </Form>

      </div>
    </div>
  );
};

export default Login;