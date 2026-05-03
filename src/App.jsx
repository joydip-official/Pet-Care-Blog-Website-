import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Blog from './pages/Blog.jsx';
import BlogList from './pages/BlogList.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'auto' : 'auto' }); }, [pathname]);
  return null;
}

export default function App() {
  // Header shadow on scroll (mirrors original main.js)
  useEffect(() => {
    const header = document.querySelector('.site-header');
    const onScroll = () => {
      if (header) header.style.boxShadow = window.scrollY > 4 ? '0 2px 12px rgba(15,23,42,.06)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<Blog />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
