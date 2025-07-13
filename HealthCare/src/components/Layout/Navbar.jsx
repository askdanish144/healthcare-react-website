import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';


const Navbar = ({ setColor, color }) => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
   };

   // Close menu when clicking outside
   useEffect(() => {
      const handleClickOutside = (event) => {
         if (isMenuOpen && !event.target.closest('.nav__container')) {
            setIsMenuOpen(false);
         }
      };

      document.addEventListener('click', handleClickOutside);
      return () => {
         document.removeEventListener('click', handleClickOutside);
      };
   }, [isMenuOpen]);

   // Close menu on escape key
   useEffect(() => {
      const handleEscape = (event) => {
         if (event.key === 'Escape' && isMenuOpen) {
            setIsMenuOpen(false);
         }
      };

      document.addEventListener('keydown', handleEscape);
      return () => {
         document.removeEventListener('keydown', handleEscape);
      };
   }, [isMenuOpen]);

   // Prevent body scroll when menu is open
   useEffect(() => {
      if (isMenuOpen) {
         document.body.classList.add('menu-open');
      } else {
         document.body.classList.remove('menu-open');
      }

      return () => {
         document.body.classList.remove('menu-open');
      };
   }, [isMenuOpen]);

   return (
      <>
         {/* Navbar  */}
         <nav className="section__container nav__container" style={setColor ? { backgroundColor: color } : { backgroundColor: 'transparent' }}>
            <Link to="/" className="nav__logo">
               Health<span>Care</span>
            </Link>
            
            {/* Hamburger Menu Button */}
            <div className="nav__hamburger" onClick={toggleMenu}>
               <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
               <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
               <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            </div>

            {/* Navigation Links */}
            <ul className={`nav__links ${isMenuOpen ? 'nav__links--open' : ''}`}>
               <li className="link">
                  <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
               </li>
               <li className="link">
                  <Link to="/about-us" onClick={() => setIsMenuOpen(false)}>About Us</Link>
               </li>
               <li className="link">
                  <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
               </li>
               <li className="link">
                  <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
               </li>
               <li className="link">
                  <Link to="/" onClick={() => setIsMenuOpen(false)}>Blog</Link>
               </li>
               <li className="link nav__cta">
                  <Link className="myBtn" to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
               </li>
            </ul>
         </nav>
      </>
   )
}

export default Navbar; 
