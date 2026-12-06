import React from 'react';
import SliderPage, {
  Slide,
  SliderButton,
} from '@site/src/components/SliderPage';
import SocialLinks from '@site/src/components/SocialLinks';

export default function About() {
  return (
    <SliderPage
      title="About | Rosaria Giorgi"
      description="A bit about Rosaria Giorgi"
      ogImage="https://www.rosariagiorgi.com/assets/images/RosariaGiorgi-face.jpg"
      slides={
        <>
          <Slide
            heading="Ghizzano, Tuscany"
            image="/assets/images/Ghizzano-1.jpg"
            infoClass="dark_background"
            popoverId="Childhood-popover"
            popover="I grew up in a quaint little Italian village, nestled among the rolling hills of Tuscany. With more books than people, I read all the time, devouring every genre that came my way."
            button={
              <SliderButton label="Childhood" popoverTarget="Childhood-popover" />
            }
          />

          <Slide
            heading="Pisa, Italy"
            image="/assets/images/Pisa-2.jpg"
            infoClass="dark_background"
            popoverId="University-popover"
            popover="I studied Scandinavian Languages and Literature, graduating summa cum laude from the University of Pisa."
            button={
              <SliderButton label="University" popoverTarget="University-popover" />
            }
          />

          <Slide
            heading="Copenhagen, Denmark"
            image="/assets/images/Copenhagen-4.webp"
            infoClass="dark_background"
            popoverId="Researcher-popover"
            popover={
              <>
                My thesis took me to Copenhagen. I stumbled across the bold idea
                of a Denmark-Sweden bridge, which would later captivate
                audiences worldwide when starring in its own TV show …
                <i>The Bridge</i>.
              </>
            }
            button={
              <SliderButton label="Researcher" popoverTarget="Researcher-popover" />
            }
          />

          <Slide
            heading="Dublin, Ireland"
            image="/assets/images/Dublin-1.jpg"
            infoClass="dark_background"
            popoverId="Entrepreneur-popover"
            popover="The Celtic Tiger transformed me into an entrepreneur. I founded a fashion startup and spent over a decade in Dublin, mastering the art of dodging raindrops."
            button={
              <SliderButton
                label="Entrepreneur"
                popoverTarget="Entrepreneur-popover"
              />
            }
          />

          <Slide
            heading="The World"
            image="/assets/images/Xauxa-1.jpg"
            infoClass="dark_background"
            popoverId="Startups-popover"
            popover="I’ve been a founder in fashion, technology, travel and even chocolate startups. These ventures have taken me on a thrilling journey where style meets innovation and wanderlust fuels progress."
            button={
              <SliderButton label="Startups" popoverTarget="Startups-popover" />
            }
          />

          <Slide
            heading="Toronto, Canada"
            image="/assets/images/Puccino-1.jpg"
            infoClass="dark_background"
            popoverId="Author-popover"
            popover="I swapped the Irish rain for the Canadian snow when I moved to Toronto, where I currently live with my husband and our feline overlord, Puccino, aka The King of Toronto."
            button={
              <SliderButton label="Author" popoverTarget="Author-popover" />
            }
          />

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
