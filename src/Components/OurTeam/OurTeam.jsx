import Banner from "../Banner/Banner";
import img1 from '../../assets/8.jpeg'
import img2 from '../../assets/9.jpeg'
import img3 from '../../assets/10.jpeg'
import img4 from '../../assets/11.jpeg'
import img5 from '../../assets/12.jpeg'
import img6 from '../../assets/16.jpg'
import './OurTeam.css'

function OurTeam() {
  return (
    <>
      <Banner title="Our Team" secTitle="Our Team" />
      
      <div className="container">
        <div className="container my-5">
  <div className="row text-center">
    {/* DOCTOR 1*/}
    <div className=" col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4">
        <div className="team-img-wrapper mb-3">
          <img src={img1} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr.Toni Smith</h4>
        <p>Dentist</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>

    {/* DOCTOR 2 */}
    <div className=" col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4 border-primary">
        <div className="team-img-wrapper mb-3">
          <img src={img2} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr. Mahfuz Riad</h4>
        <p>Chiropractor</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>

    {/* DOCTOR 3*/}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4">
        <div className="team-img-wrapper mb-3">
          <img src={img3} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr. David Benjamin</h4>
        <p>Cardiologist</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="container my-5">
  <div className="row text-center">
    {/* DOCTOR 4*/}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4">
        <div className="team-img-wrapper mb-3">
          <img src={img4} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr.Sara Gomez </h4>
        <p>Orthopedist</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>

    {/* DOCTOR 5*/}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4 border-primary">
        <div className="team-img-wrapper mb-3">
          <img src={img5} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr.Christian Gerard </h4>
        <p>Neurologist</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>

    {/* DOCTOR 6*/}
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card border-0 shadow-sm p-4">
        <div className="team-img-wrapper mb-3">
          <img src={img6} className="rounded-circle img-fluid" alt="Doctor" />
        </div>
        <h4>Dr.Mahmoud Shaker  </h4>
        <p>Pediatrician</p>
        <div className="social-links">
           <i className="fab fa-twitter mx-2"></i>
           <i className="fab fa-linkedin mx-2"></i>
           <i className="fab fa-instagram mx-2"></i>
        </div>
      </div>
    </div>
  </div>
</div>
        
      </div>
    </>
  );
}

export default OurTeam;