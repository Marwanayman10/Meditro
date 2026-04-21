import Banner from '../Banner/Banner'
import AboutUs from '../AboutUs/AboutUs'
import './About.css'

function About() {
  return (
    <>
    <Banner title="About Us" secTitle="About Us" />
    <AboutUs />
    <br />
    
      
    <div className="container mt-5">
      <div className="row">
        
        <div className="custom-card col-md-6 col-lg-3">
          <div className="card-content">
            <h2>120</h2>
            <h4 className="card-title">Years With You</h4>
            <p className="card-text">
              Etiam ante ante, molestie vitae cursus ac, pharetra euismod libero.
            </p>
          </div>
        </div>

        <div className="custom-card col-md-6 col-lg-3">
          <div className="card-content">
            <h2>400</h2>
            <h4 className="card-title">Awards</h4>
            <p className="card-text">
              Etiam ante ante, molestie vitae cursus ac, pharetra euismod libero.
            </p>
          </div>
        </div>

        <div className="custom-card col-md-6 col-lg-3">
          <div className="card-content">
            <h2>250</h2>
            <h4 className="card-title">Doctors</h4>
            <p className="card-text">
              Etiam ante ante, molestie vitae cursus ac, pharetra euismod libero.
            </p>
          </div>
        </div>

        <div className="custom-card col-md-6 col-lg-3">
          <div className="card-content">
            <h2>800</h2>
            <h4 className="card-title">Satisfied Client</h4>
            <p className="card-text">
              Etiam ante ante, molestie vitae cursus ac, pharetra euismod libero.
            </p>
          </div>
        </div>

      </div>
    </div>
               
 
                
            
            
        
        
            
      
    </>
  )
}

export default About
