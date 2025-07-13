import React from 'react'
import doctorImage1 from "../../assets/images/doctor-1.jpg"
import doctorImage2 from "../../assets/images/doctor-2.jpg"
import doctorImage3 from "../../assets/images/doctor-3.jpg"

const OurSpecialDoctors = () => {
   return (
      <>
         {/* Our Special Doctors  */}
         <section className="section__container doctors__container" id="pages">
            <div className="doctors__header">
               <div className="doctors__header__content">
                  <h2 className="section__header">Our Special Doctors</h2>
                  <p>
                     We take pride in our exceptional team of doctors, each a specialist
                     in their respective fields.
                  </p>
               </div>
               <div className="doctors__nav">
                  <span><i className="ri-arrow-left-line"></i></span>
                  <span><i className="ri-arrow-right-line"></i></span>
               </div>
            </div>
            <div className="doctors__grid">
               <div className="doctors__card">
                  <div className="doctors__card__image">
                     <img src={doctorImage1} alt="doctor" />
                     <div className="doctors__socials">
                        <span><i className="ri-instagram-line"></i></span>
                        <span><i className="ri-facebook-fill"></i></span>
                        <span><i className="ri-heart-fill"></i></span>
                        <span><i className="ri-twitter-fill"></i></span>
                     </div>
                  </div>
                  <h4>Dr. Emily Smith</h4>
                  <p>Cardiologist</p>
               </div>
               <div className="doctors__card">
                  <div className="doctors__card__image">
                     <img src={doctorImage2} alt="doctor" />
                     <div className="doctors__socials">
                        <span><i className="ri-instagram-line"></i></span>
                        <span><i className="ri-facebook-fill"></i></span>
                        <span><i className="ri-heart-fill"></i></span>
                        <span><i className="ri-twitter-fill"></i></span>
                     </div>
                  </div>
                  <h4>Dr. James Anderson</h4>
                  <p>Neurosurgeon</p>
               </div>
               <div className="doctors__card">
                  <div className="doctors__card__image">
                     <img src={doctorImage3} alt="doctor" />
                     <div className="doctors__socials">
                        <span><i className="ri-instagram-line"></i></span>
                        <span><i className="ri-facebook-fill"></i></span>
                        <span><i className="ri-heart-fill"></i></span>
                        <span><i className="ri-twitter-fill"></i></span>
                     </div>
                  </div>
                  <h4>Dr. Michael Lee</h4>
                  <p>Dermatologist</p>
               </div>
            </div>
         </section>
      </>
   )
}

export default OurSpecialDoctors
