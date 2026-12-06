import React from 'react';
import Link from '@docusaurus/Link';

/**
 * Dark site footer for the non-slider pages, echoing the original design:
 * near-black band, Cormorant SC, red accent links, social links.
 */
export default function SiteFooter() {
  return (
    <footer className="ms-footer">
      <div className="ms-footer-inner">
        <nav className="ms-footer-nav" aria-label="Footer">
          <div className="ms-footer-col">
            <h6 className="ms-footer-title">Rosaria Giorgi</h6>
            <ul>
              <li>
                <Link to="/books">The Less Unkind</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
          </div>
          <div className="ms-footer-col">
            <h6 className="ms-footer-title">Explore</h6>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="ms-footer-col">
            <h6 className="ms-footer-title">Follow</h6>
            <ul>
              <li>
                <a href="https://instagram.com/rosaria.giorgi" target="_blank">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/rosariagiorgi.com" target="_blank">
                  Bluesky
                </a>
              </li>
              <li>
                <a href="mailto:info@rosariagiorgi.com">info@rosariagiorgi.com</a>
              </li>
            </ul>
          </div>
        </nav>
        <div className="ms-footer-bottom">
          <span>© {new Date().getFullYear()} Rosaria Giorgi · Mystery Writer</span>
          <span className="ms-footer-tag">The Less Unkind — a novel</span>
        </div>
      </div>
    </footer>
  );
}
