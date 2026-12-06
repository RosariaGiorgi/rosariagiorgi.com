import React from 'react';
import SliderPage, { Slide } from '@site/src/components/SliderPage';
import SocialLinks from '@site/src/components/SocialLinks';

export default function Home() {
  return (
    <SliderPage
      title="Rosaria Giorgi | Mystery Writer"
      description="Mystery Writer"
      ogImage="https://www.rosariagiorgi.com/assets/images/RosariaGiorgi-sq.jpg"
      slides={
        <>
          {/* Slide 1 */}
          <Slide image="/assets/images/RosariaGiorgi-right.jpg" rightAlign>
            <div className="right-image">
              <a
                href="https://crimewriterscanada.com/index.php/en/page/books/book-detail/the-less-unkind-6813a4afb4f7a5.41159080"
                target="_blank"
              >
                <img
                  src="/assets/images/CWCLogo-Square-black.png"
                  style={{ width: 64 }}
                />
              </a>
              <img
                src="/assets/images/wfwa-logo.webp"
                style={{ width: 56, verticalAlign: 'bottom' }}
              />
            </div>
            <h1>Rosaria Giorgi</h1>
            <a href="/books" className="ms-btn--slider">
              Mystery Writer
            </a>
          </Slide>

          {/* Slide 2 */}
          <Slide
            heading="The Less Unkind"
            image="/assets/images/Nativity-1.jpg"
            popoverId="TheLessUnkind-popover"
            popover="An irreplaceable masterpiece or a human life: which would you choose to sacrifice?"
            button={
              <a href="/books" className="ms-btn--slider">
                A Novel
              </a>
            }
          />

          {/* Slide 3 — socials + get in touch */}
          <Slide
            image="/assets/images/RosariaGiorgi-3.jpg"
            infoClass="dark_background"
          >
            <SocialLinks />
            <a
              href="mailto:info@rosariagiorgi.com"
              target="_blank"
              className="ms-btn--slider"
            >
              Get in Touch
            </a>
          </Slide>
        </>
      }
    />
  );
}
