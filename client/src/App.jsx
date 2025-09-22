import './App.css';
import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';
import AuthPage from './pages/AuthPage';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// ✅ Lazy-loaded pages
const Landing = lazy(() => import('./pages/Landing'));
const WhyUs = lazy(() => import('./pages/WhyUs'));
const Shop = lazy(() => import('./pages/Shop'));
const Gallerypage = lazy(() => import('./pages/Gallerypage'));

// ✅ Scroll to top component
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);
  return null;
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Router>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Navbar />
      <ScrollToTop /> 
      
      <Suspense fallback={<div className="h-screen flex justify-center items-center text-xl">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/why" element={<WhyUs />} />
          <Route path="/gallery" element={<Gallerypage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<AuthPage/>}/>
        </Routes>
      </Suspense>
      
      <Footer />
    </Router>
  );
}

export default App;
