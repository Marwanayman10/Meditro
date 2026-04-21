import React from 'react'
import headerimg from '../../assets/2.png'
import './Home.css'
import AboutUs from '../../Components/AboutUs/AboutUs'
import Working from '../../Components/Working/Working'
import Book from '../../Components/Book/Book'

function Home() {
  return (
    <>
    <header>
        <div className="container">
            <div className="row">
                <div className="col-md-6 col-lg-6">
                    <h5>We provide All Health Care</h5>
                    <h2>Protect your health and take care to of your health</h2>
                    <button><a href="#">Read More</a></button>
                </div>
                <div className="col-lg-6 col-md-6">
                    <img className='image' src={headerimg} alt="headerimg" />

                </div>
            </div>
        </div>
    </header>
    <AboutUs />
    <Working/>
    <Book/>
    
    </>
    
  )
}

export default Home
