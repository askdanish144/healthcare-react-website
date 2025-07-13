import React, { useRef } from 'react';
import { contactFormService } from '../../services/Service';

const ContactForm = () => {

   const firstName = useRef("");
   const lastName = useRef("");
   const address = useRef("");
   const email = useRef("");
   const query = useRef("");

   const handleFormSubmit = (e) => {
      e.preventDefault();
      
      contactFormService({
         firstName: firstName.current.value,
         lastName: lastName.current.value,
         address: address.current.value,
         email: email.current.value,
         query: query.current.value
      })

      firstName.current.value = "";
      lastName.current.value = "";
      address.current.value = "";
      email.current.value = "";
      query.current.value = "";
   }
   return (
      <>
         {/* Contact Form  */}
         <div className="header__form">
            <form onSubmit={handleFormSubmit}>
               <h4>Book Appointment</h4>
               <input type="text" placeholder="First Name" ref={firstName} />
               <input type="text" placeholder="Last Name" ref={lastName} />
               <input type="text" placeholder="Address" ref={address} />
               <input type="email" placeholder="Email." ref={email} />
               <textarea
                  name="query"
                  id="query"
                  placeholder="Elaborate Your Query"
                  rows={4}
                  ref={query}
               ></textarea>
               <button className="myBtn form__btn">Confirm Appointment</button>
            </form>
         </div>
      </>
   )
}

export default ContactForm
