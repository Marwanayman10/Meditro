import React from 'react'
import { IoMdHome } from "react-icons/io";
import { Link } from 'react-router-dom';
import './Banner.css'

function Banner({ title="Contact Us" , secTitle="Contact us"}) {
  return (
    <section className='banner'>
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-md-12">
                    <h2>{title}</h2>
                    <li>
                        <Link to="/"><IoMdHome /> Home</Link> / {secTitle}
                      </li>
                </div>
            </div>
        </div>
    </section>
      
   
  )
}

export default Banner
