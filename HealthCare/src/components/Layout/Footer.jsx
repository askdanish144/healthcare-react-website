import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
   return (
      <>
         <footer className="footer">
            <div className="section__container footer__container">
               <div className="footer__col">
                  <h3>Health<span>Care</span></h3>
                  <p>
                     We are honored to be a part of your healthcare journey and committed
                     to delivering compassionate, personalized, and top-notch care every
                     step of the way.
                  </p>
                  <p>
                     Trust us with your health, and let us work together to achieve the
                     best possible outcomes for you and your loved ones.
                  </p>
               </div>
               <div className="footer__links">
                  <div className="footer__col">
                     <h4>About Us</h4>
                     <p>
                        <Link to="/">Home</Link>
                     </p>
                     <p>
                        <Link to="/about-us">About Us</Link>
                     </p>
                     <p>
                        <Link to="/services">Services</Link>
                     </p>
                     <p>
                        <Link to="/">Our Blog</Link>
                     </p>
                     <p>
                        <Link to="/">Terms & Conditions</Link>
                     </p>
                  </div>
                  <div className="footer__col">
                     <h4>Services</h4>
                     <p>
                        <Link to="#">Search Terms</Link>
                     </p>
                     <p>
                        <Link to="#">Advance Search</Link>
                     </p>
                     <p>
                        <Link to="#">Privacy Policy</Link>
                     </p>
                     <p>
                        <Link to="#">Suppliers</Link>
                     </p>
                     <p>
                        <Link to="#">Our Stores</Link>
                     </p>
                  </div>
               </div>
               <div className="footer_info_col">
                  <h4>Contact Us</h4>
                  <p>
                     <i className="ri-map-pin-2-fill"></i> 123, London Bridge Street, London
                  </p>
                  <p>
                     <i className="ri-mail-fill"></i> support@care.com
                  </p>
                  <p>
                     <i className="ri-phone-fill"></i> (+012) 3456 789
                  </p>
               </div>
            </div>
            <div className="footer__bar">
               <div className="footer__bar__content">
                  <p>Copyright © HealthCare LLC. All rights reserved.</p>
                  <div className="footer__socials">
                     <span><i className="ri-instagram-line"></i></span>
                     <span><i className="ri-facebook-fill"></i></span>
                     <span><i className="ri-heart-fill"></i></span>
                     <span><i className="ri-twitter-fill"></i></span>
                  </div>
               </div>
            </div>
         </footer>
      </>
   )
}

export default Footer
