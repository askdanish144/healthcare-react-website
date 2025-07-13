import React from 'react'
import { Link } from 'react-router-dom';
import heroDoctorImg from '../../assets/images/hero-doctor.jpg';
import Navbar from '../Layout/Navbar';
import Footer from '../Layout/Footer';

const PageNotFound = () => {
  return (
    <>
      <header>
        <Navbar />
        <div style={{
          backgroundImage: `linear-gradient(to right, rgba(12, 100, 85, 0.95), rgba(12, 100, 85, 0.8)), url(${heroDoctorImg})`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div className="section__container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '40vh' }}>
            <h1 style={{ color: 'var(--white)', fontSize: '5rem', fontWeight: 700, marginBottom: '1rem' }}>404</h1>
            <h2 className="section__header" style={{ color: 'var(--white)', marginBottom: '1rem' }}>Page Not Found</h2>
            <p style={{ color: 'var(--primary-color-light)', fontSize: '1.2rem', marginBottom: '2rem', textAlign: 'center', maxWidth: 500 }}>
              Oops! The page you are looking for does not exist or has been moved.<br />
              Please check the URL or return to the homepage.
            </p>
            <Link to="/" className="myBtn" style={{ backgroundColor: 'var(--secondary-color)', color: 'var(--white)' }}>
              Go to Home
            </Link>
          </div>
        </div>
      </header>

      <Footer />
    </>
  )
}

export default PageNotFound
