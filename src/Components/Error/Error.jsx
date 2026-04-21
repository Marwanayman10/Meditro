import React from 'react'
import Banner from '../Banner/Banner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FaFaceSadCry } from "react-icons/fa6";
import './Error.css';

function Error() {
  return (
    <>
    <Banner title="Page Not Found" secTitle="Page Not Found" />
    <div className="container text-center">
        <div className="row">
            <div className="col-md-12">
                <div className="txt">
                    <h1 className='display'>4<span><FaFaceSadCry /></span>4</h1>
                <h4>The Page you were looking for, couldn't be found.</h4>
                <p>The page you are looking for might have been removed, had its name changed,
                    or is temporarily unavailable.</p>
                    <button>back</button>
                    <button>back to home</button>
                </div>
                
            </div>
        </div>
    </div>
      
    </>
  )
}

export default Error;
