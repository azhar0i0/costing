import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from './components/Navbaar.jsx';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import PricingCard from './pages/PricingCard';
import Contact from './pages/Contact';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import ForgotPassword from './pages/ForgotPassword';
import DashboardLayout from './pages/dashboard/DashboardLayout'; // ⬅️ Make sure this exists

// Wrapper for hiding Navbar/Footer on auth pages
function AppWrapper() {
  const location = useLocation();

  const hideNavbarFooter = [
    '/signin',
    '/signup',
    '/forgot-password',
    '/dashboard',         // Hide public navbar/footer for dashboard
  ];

  const shouldHide = hideNavbarFooter.some((path) =>
    location.pathname.toLowerCase().startsWith(path)
  );

  return (
    <>
      {!shouldHide && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<PricingCard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dashboard Route (private layout with sidebar/pages) */}
        <Route path="/dashboard/*" element={<DashboardLayout />} />
      </Routes>
      {!shouldHide && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;
