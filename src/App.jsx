import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Admin from './pages/Admin';
import VideoSection from './components/VideoSection';
import Collections from './pages/Collections';
import OurStory from './pages/OurStory';
import Ingredients from './pages/Ingredients';
import Journal from './pages/Journal';
import { ShopProvider } from './context/ShopContext';

// Scroll to top on route change component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <VideoSection />
      <Features />
    </>
  );
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

function App() {
  return (
    <ShopProvider>
      <Router>
        <ScrollToTop />
        <div className="bg-black min-h-screen text-white">
          <Routes>
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/collections" element={<Layout><Collections /></Layout>} />
            <Route path="/our-story" element={<Layout><OurStory /></Layout>} />
            <Route path="/ingredients" element={<Layout><Ingredients /></Layout>} />
            <Route path="/journal" element={<Layout><Journal /></Layout>} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <Cart />
        </div>
      </Router>
    </ShopProvider>
  );
}

export default App;
