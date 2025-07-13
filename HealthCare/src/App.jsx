import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HeroHeaderSection from './components/Sections/HeroHeaderSection';
import { Outlet, useLocation } from 'react-router-dom';
import ScrollToTop from './components/Sections/ScrollToTop';

function App() {

  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      <ScrollToTop />
      {isHome ? <HeroHeaderSection /> : <Navbar setColor={true} color="#0c6455" />}
      <Outlet />
      <Footer />
    </>
  )
}

export default App;