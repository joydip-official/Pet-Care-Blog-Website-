import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="PuppyCare home">
          <span className="logo-mark" aria-hidden="true">🐾</span>
          <span className="logo-text">Puppy<span>Care</span></span>
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-list"
            aria-label="Toggle menu"
            onClick={() => setOpen(o => !o)}
          >
            <span></span><span></span><span></span>
          </button>
          <ul id="nav-list" className={`nav-list${open ? ' is-open' : ''}`}>
            <li><NavLink to="/" end className={({isActive}) => 'nav-link' + (isActive ? ' is-active' : '')}>Home</NavLink></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li className="has-dropdown">
              <a href="#treats" className="nav-link">Treats <span className="caret" aria-hidden="true">▾</span></a>
            </li>
            <li><a href="#training" className="nav-link">Training</a></li>
            <li><a href="#accessories" className="nav-link">Accessories</a></li>
            <li><NavLink to="/blog" className={({isActive}) => 'nav-link' + (isActive ? ' is-active' : '')}>Blog</NavLink></li>
          </ul>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-3.5-3.5"/></svg>
          </button>
          <a href="#book" className="btn btn-primary">Book Now</a>
        </div>
      </div>
    </header>
  );
}
