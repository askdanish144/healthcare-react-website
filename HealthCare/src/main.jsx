import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
// import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import './responsive.css'
import 'remixicon/fonts/remixicon.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import About from './components/Sections/About.jsx';
import HomePage from './components/Sections/HomePage.jsx';
import Services from './components/Sections/SpecialService.jsx';
import PageNotFound from './components/Sections/PageNotFound.jsx';
import ContactForm from './components/Sections/ContactForm.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about-us", element: <About /> },
      { path: "/services", element: <Services /> },
      { path: "/contact", element: <ContactForm /> },
    ]
  },
  // ❗ This is OUTSIDE of the App layout:
  {
    path: "*",
    element: <PageNotFound />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
