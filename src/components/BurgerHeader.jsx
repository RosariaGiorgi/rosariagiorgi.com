import React, { useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';

const NAV_ITEMS = [
  { to: '/', label: 'Home', sub: 'Back to home page' },
  { to: '/books', label: 'Books', sub: 'The Less Unkind' },
  { to: '/blog', label: 'Blog', sub: 'Notes & news' },
  { to: '/about', label: 'About', sub: 'A bit about me' },
  { to: '/contact', label: 'Contact', sub: 'Get in touch' },
];
/**
 * Light top bar for the non-slider pages: RG logo, inline menu, and the
 * same full-screen burger overlay as the slider pages, on a white header.
 */
export default function BurgerHeader() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const burger = root.querySelector('.hamburger');
    const nav = root.querySelector('.ms-nav');

    // Highlight the current page in the inline header menu
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    root.querySelectorAll('.ms-header-link').forEach((a) => {
      const href = a.getAttribute('href').replace(/\/$/, '') || '/';
      if (path === href || path.startsWith(href + '/')) {
        a.classList.add('ms-header-link--active');
      }
    });

    let clicked = 0;
    const onBurger = () => {
      clicked += 1;
      burger.classList.toggle('is-active');
      nav.classList.toggle('is-visible');
      if (clicked % 2 === 1) {
        root.querySelectorAll('.logo-light').forEach((el) => {
          el.classList.add('current');
          el.classList.remove('active');
        });
      }
    };
    burger.addEventListener('click', onBurger);
    const links = root.querySelectorAll('.ms-navbar a');
    const close = () => {
      if (nav.classList.contains('is-visible')) burger.click();
    };
    return () => {
      burger.removeEventListener('click', onBurger);
      links.forEach((l) => l.removeEventListener('click', close));
    };
  }, []);

  return (
    <header ref={ref} className="ms-header ms-header--light">
      <nav className="ms-nav">
        <a className="ms-logo" href="/" aria-label="Rosaria Giorgi — home">
          <span className="logo-light current">
            <img src="/img/RG.svg" alt="Rosaria Giorgi logo" />
          </span>
        </a>
        {/* Inline header menu */}
        <ul className="ms-header-menu">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link className="ms-header-link" to={item.to}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="hamburger-label">&nbsp;</span>
        <button className="hamburger" type="button" aria-label="Open menu">
          <span className="hamburger-box">
            <span className="hamburger-inner">
              <svg
                width="26"
                height="20"
                viewBox="0 0 26 20"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <g stroke="currentColor" strokeWidth="2">
                  <line x1="0" y1="2" x2="26" y2="2" />
                  <line x1="0" y1="10" x2="26" y2="10" />
                  <line x1="0" y1="18" x2="26" y2="18" />
                </g>
              </svg>
            </span>
          </span>
        </button>
        <div className="height-full-viewport">
          <ul className="ms-navbar">
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.to}>
                <Link to={item.to}>
                  <span className="ms-btn">{item.label}</span>
                  <span className="nav-item__label">{item.sub}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
