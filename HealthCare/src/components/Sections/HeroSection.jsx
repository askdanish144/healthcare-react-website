import React from 'react'
import { Link } from 'react-router-dom';

const HeroSection = () => {
   return (
      <>
         {/* Hero Section  */}
         <div className="section__container header__container" id="home">
            <div className="header__content">
               <h1>Providing an Exceptional Patient Experience</h1>
               <p>
                  Welcome, where exceptional patient experiences are our priority.
                  With compassionate care, state-of-the-art facilities, and a
                  patient-centered approach, we're dedicated to your well-being. Trust
                  us with your health and experience the difference.
               </p>
               <Link to="/services" className="myBtn">
                  See Services
               </Link>
            </div>
         </div>
      </>
   )
}

export default HeroSection; 
