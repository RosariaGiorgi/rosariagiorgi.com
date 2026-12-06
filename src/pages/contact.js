import React from 'react';
import SliderPage, { Slide } from '@site/src/components/SliderPage';
import SocialLinks from '@site/src/components/SocialLinks';

export default function Contact() {
  return (
    <SliderPage
      title="Contact | Rosaria Giorgi"
      description="Get in touch"
      ogImage="https://www.rosariagiorgi.com/assets/images/RosariaGiorgi-face.jpg"
      slides={
        <>
          <Slide
            image="/assets/images/RosariaGiorgi-3.jpg"
            infoClass="dark_background"
          >
            <SocialLinks />
            <a href="mailto:info@rosariagiorgi.com" className="ms-btn--slider">
              Get in Touch
            </a>
          </Slide>
        </>
      }
    />
  );
}
