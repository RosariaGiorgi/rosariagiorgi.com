import React from 'react';
import Layout from '@theme/Layout';
import useSliderPage from '@site/src/lib/slider';

/**
 * SliderPage — faithful port of the original site's page skeleton:
 * preloader, fixed header with full-screen burger menu, Swiper slider,
 * popovers and all. The per-page content is passed via `slides`.
 */
export default function SliderPage({ title, description, ogImage, slides }) {
  const containerRef = useSliderPage();

  return (
    <Layout
      title={title}
      description={description}
      image={ogImage}
      wrapperClassName="ms-page-body"
    >
      <div ref={containerRef} className="rg-site">
        {/* Preloader */}
        <div className="ms-preloader" />
        {/* Header */}
        <header className="ms-header navbar-white">
          <nav className="ms-nav">
            <button className="hamburger" type="button">
              <span className="hamburger-box">
                <span className="hamburger-label">&nbsp;</span>
                <span className="hamburger-inner logo-light current">
                  <img src="/img/RG.svg" alt="logo image" />
                </span>
              </span>
            </button>
            <div className="height-full-viewport">
              <ul className="ms-navbar">
                <li className="nav-item">
                  <a href="/">
                    <span className="ms-btn">Home</span>
                    <span className="nav-item__label">Back to home page</span>
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/blog">
                    <span className="ms-btn">Blog</span>
                    <span className="nav-item__label">Notes &amp; news</span>
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/books">
                    <span className="ms-btn">Books</span>
                    <span className="nav-item__label">The Less Unkind</span>
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/about">
                    <span className="ms-btn">About</span>
                    <span className="nav-item__label">A bit about me</span>
                  </a>
                </li>
                <li className="nav-item">
                  <a href="/contact">
                    <span className="ms-btn">Contact</span>
                    <span className="nav-item__label">Get in touch</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </header>
        {/* Container */}
        <main className="ms-container home-slider">
          {/* Swiper Slider */}
          <div className="swiper-container">
            <div className="swiper-wrapper">{slides}</div>
            <div className="swiper-nav-btn">
              <div className="swiper-button-prev swiper-button-white">prev</div>
              <div className="swiper-button-next swiper-button-white">
                next
              </div>
            </div>
            {/* Pagination */}
            <div className="expanded-timeline">
              <div className="expanded-timeline__counter">
                <span>1</span>
                <span>1</span>
              </div>
              <div className="swiper-pagination swiper-pagination-progress">
                <span className="swiper-pagination-progressbar" />
              </div>
              <div className="scroll-message">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16.5 15.98"
                  className="scroll-svg"
                >
                  <title>Asset 1</title>
                  <g>
                    <g data-name="Layer 1">
                      <polygon
                        fill="#fff"
                        points="0 4.64 0.71 5.34 3.85 2.2 3.85 15.98 4.85 15.98 4.85 2.2 8 5.34 8.71 4.64 4.35 0.29 0 4.64"
                      />
                      <polygon
                        fill="#fff"
                        points="11.65 0 11.65 13.79 8.5 10.64 7.79 11.35 12.15 15.7 16.5 11.35 15.79 10.64 12.65 13.79 12.65 0 11.65 0"
                      />
                    </g>
                  </g>
                </svg>
                &gt;Scroll
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}

/**
 * One slider slide. Mirrors the original slide markup:
 * overlays, background-image div, info block with popover + button.
 */
export function Slide({
  image,
  backgroundColor,
  imageClass,
  infoClass,
  heading,
  kicker,
  button,
  popoverId,
  popover,
  children,
  rightAlign,
}) {
  const style = {};
  if (image) style.backgroundImage = `url('${image}')`;
  if (backgroundColor) style.backgroundColor = backgroundColor;

  const classes = ['slide-inner--image'];
  if (imageClass) classes.push(imageClass);
  if (rightAlign) classes.push('right-align-background');

  return (
    <div className="swiper-slide">
      <div className="slide-inner">
        <div className="overlay" />
        <div className={classes.join(' ')} style={style} />
        <div className={`slide-inner--info${infoClass ? ` ${infoClass}` : ''}`}>
          {popover && (
            <div id={popoverId} className="rg-popover" popover="auto">
              <p>{popover}</p>
            </div>
          )}
          {kicker && <h6>{kicker}</h6>}
          {children}
          {heading && <h1>{heading}</h1>}
          {button}
        </div>
      </div>
    </div>
  );
}

/**
 * Red slider CTA button. `target` selects popover behaviour (button) or
 * a link (href).
 */
export function SliderButton({ label, href, popoverTarget, className }) {
  if (href) {
    return (
      <a
        href={href}
        className={`ms-btn--slider${className ? ` ${className}` : ''}`}
      >
        {label}
      </a>
    );
  }
  return (
    <button
      popovertarget={popoverTarget}
      className={`ms-btn--slider${className ? ` ${className}` : ''}`}
    >
      {label}
    </button>
  );
}
