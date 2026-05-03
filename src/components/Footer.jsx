import NewsletterForm from './NewsletterForm.jsx';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/" className="logo">
            <span className="logo-mark" aria-hidden="true">🐾</span>
            <span className="logo-text">Puppy<span>Care</span></span>
          </Link>
          <p>Your trusted resource for pet care guides, honest reviews, and expert tips to help your furry friend live a happy, healthy life.</p>
          <ul className="socials" aria-label="Social media">
            <li><a href="#" aria-label="Facebook">f</a></li>
            <li><a href="#" aria-label="Instagram">ig</a></li>
            <li><a href="#" aria-label="YouTube">yt</a></li>
            <li><a href="#" aria-label="Pinterest">p</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#">About Us</a></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Categories</h3>
          <ul>
            <li><a href="#">Dog Care</a></li>
            <li><a href="#">Cat Care</a></li>
            <li><a href="#">Nutrition</a></li>
            <li><a href="#">Training</a></li>
            <li><a href="#">Small Pets</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Resources</h3>
          <ul>
            <li><a href="#">Product Reviews</a></li>
            <li><a href="#">Buying Guides</a></li>
            <li><a href="#">Pet Tools</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Glossary</a></li>
          </ul>
        </div>

        <div className="footer-col footer-news">
          <h3>Newsletter</h3>
          <p>Get the latest pet care tips &amp; guides straight to your inbox.</p>
          <NewsletterForm id="news-email" buttonLabel="Subscribe" />
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2024 PuppyCare. All rights reserved.</p>
        <ul className="legal">
          <li><a href="#">Affiliate Disclosure</a></li>
          <li><a href="#">Terms &amp; Conditions</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
    </footer>
  );
}
