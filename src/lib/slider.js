/**
 * Rosaria Giorgi — slider engine, ported from assets/js/main.js to React.
 * Uses the exact same libraries as the original site: Swiper 3 + anime.js 2.
 */
import { useEffect, useRef } from 'react';
import anime from 'animejs';

/*------------------
 Page Transition
-------------------*/
function pageTransition(container, onComplete) {
  var preload = anime({
    targets: container.querySelector('.ms-preloader'),
    opacity: [1, 0],
    duration: 1000,
    easing: 'easeInOutCubic',
    complete: function () {
      if (container.querySelector('.ms-preloader')) {
        container.querySelector('.ms-preloader').style.visibility = 'hidden';
      }
      const popover = container.querySelector(
        '.swiper-slide-active .rg-popover'
      );
      if (popover?.hidePopover) popover.hidePopover();
      if (onComplete) onComplete();
    },
  });
  return preload;
}

/*------------------
 Menu (hamburger)
-------------------*/
export function useMenu(containerRef) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const burger = container.querySelector('.hamburger');
    if (!burger) return undefined;

    let clicked = 0;
    const onBurger = function (e) {
      const popover = container
        .querySelector('.swiper-slide-active .rg-popover');
      if (popover?.hidePopover) popover.hidePopover();

      clicked += 1;
      burger.dataset.clicked = String(clicked);
      if (clicked % 2 === 1) {
        const current = window.scrollY;
        const lock = function () {
          window.scrollTo(0, current);
        };
        window.addEventListener('scroll', lock);
        burger.__lockScroll = lock;
      } else if (burger.__lockScroll) {
        window.removeEventListener('scroll', burger.__lockScroll);
        burger.__lockScroll = undefined;
      }
      burger.classList.toggle('is-active');
      const nav = container.querySelector('.ms-nav');
      if (nav) nav.classList.toggle('is-visible');
      const header = container.querySelector('.ms-header');
      if (header && !header.classList.contains('navbar-white')) {
        container
          .querySelectorAll('.logo-light')
          .forEach((el) => el.classList.toggle('active'));
      }
    };
    burger.addEventListener('click', onBurger);

    // Close menu when a nav link is clicked
    const navLinks = container.querySelectorAll('.ms-navbar a');
    const closeMenu = function () {
      if (nav.classList && nav.classList.contains('is-visible')) {
        burger.click();
      }
    };
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));

    return () => {
      burger.removeEventListener('click', onBurger);
      navLinks.forEach((link) => link.removeEventListener('click', closeMenu));
      if (burger.__lockScroll) {
        window.removeEventListener('scroll', burger.__lockScroll);
      }
    };
  }, [containerRef]);
}

/*------------------
   Home Slider
-------------------*/
export function useHomeSlider(containerRef) {
  const swiperRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !container.querySelector('.swiper-container')) {
      return undefined;
    }

    let destroyed = false;
    let swiperInstance = null;

    // Swiper 3 touches `window` at module scope, so it can only be
    // imported in the browser (import() keeps it out of the SSR bundle).
    import('swiper').then(({ default: Swiper }) => {
      if (destroyed) return;
      swiperInstance = initSwiper(Swiper, container);
      swiperRef.current = swiperInstance;
    });

    return () => {
      destroyed = true;
      try {
        if (swiperInstance && swiperInstance.destroy) swiperInstance.destroy(true, true);
      } catch (e) {
        /* noop */
      }
      swiperRef.current = null;
    };
  }, [containerRef]);

  return swiperRef;
}

function initSwiper(Swiper, container) {
  var interleaveOffset = -0.6;
    var interleaveEffect = {
      onProgress: function (swiper, progress) {
        for (var i = 0; i < swiper.slides.length; i++) {
          var slide = swiper.slides[i];
          var translate, innerTranslate;
          progress = slide.progress;
          if (progress > 0) {
            translate = progress * swiper.width;
            innerTranslate = translate * interleaveOffset;
          } else {
            innerTranslate =
              Math.abs(progress * swiper.width) * interleaveOffset;
            translate = 0;
          }
          slide.style.transform =
            'translate3d(' + translate + 'px,0,0)';
          const inner = slide.querySelector('.slide-inner');
          if (inner) {
            inner.style.transform =
              'translate3d(' + innerTranslate + 'px,0,0)';
          }
        }
      },
      onTouchStart: function (swiper) {
        for (var i = 0; i < swiper.slides.length; i++) {
          swiper.slides[i].style.transition = '';
        }
      },
      onSetTransition: function (swiper, speed) {
        const prevPop = container.querySelector('.swiper-slide-prev .rg-popover');
        if (prevPop?.hidePopover) prevPop.hidePopover();
        const nextPop = container.querySelector('.swiper-slide-next .rg-popover');
        if (nextPop?.hidePopover) nextPop.hidePopover();

        for (var i = 0; i < swiper.slides.length; i++) {
          const slide = swiper.slides[i];
          slide.style.transition = speed + 'ms';
          const inner = slide.querySelector('.slide-inner');
          if (inner) inner.style.transition = speed + 'ms';
        }
        anime({
          targets: container.querySelectorAll('.rg-popover'),
          opacity: [0, 1],
          duration: 2500,
          easing: 'easeInOutCubic',
          complete: function () {
            const popover = container.querySelector(
              '.swiper-slide-active .rg-popover'
            );
            if (popover?.showPopover) popover.showPopover();
          },
        });
      },
    };
    var swiperOptions = {
      loop: false,
      speed: 1000,
      grabCursor: false,
      watchSlidesProgress: true,
      mousewheelControl: true,
      keyboardControl: true,
      nextButton: '.swiper-button-next',
      prevButton: '.swiper-button-prev',
      simulateTouch: false,
      pagination: '.swiper-pagination',
      paginationType: 'progress',
      onSlideChangeEnd: function () {
        const counterEl = container.querySelector(
          '.expanded-timeline__counter span:first-child'
        );
        if (counterEl && swiper.activeIndex !== undefined) {
          counterEl.textContent = String(swiper.activeIndex + 1);
        }
      },
    };
    swiperOptions = Object.assign(swiperOptions, interleaveEffect);
    const swiper = new Swiper(
      container.querySelector('.swiper-container'),
      swiperOptions
    );

    const counterFirst = container.querySelector(
      '.expanded-timeline__counter span:first-child'
    );
    const counterLast = container.querySelector(
      '.expanded-timeline__counter span:last-child'
    );
    if (counterFirst) counterFirst.textContent = '1';
    if (counterLast) counterLast.textContent = String(swiper.slides.length);

    return swiper;
  }

/*------------------
 Full page init: preloader + slider + menu
-------------------*/
export function useSliderPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    // 1. Fade in main container (page transition entry)
    container.classList.add('loaded');
    let cont = null;
    pageTransition(container, function () {
      cont = anime({
        targets: container.querySelector('.ms-main-container'),
        opacity: [0, 1],
        easing: 'easeInOutCubic',
        duration: 1000,
        delay: 300,
      });
    });

    // 2. Handle back/forward cache restore
    const onPageshow = function (event) {
      var historyTraversal = event.persisted,
        perf = window.performance,
        perfEntries =
          perf && perf.getEntriesByType && perf.getEntriesByType('navigation'),
        perfEntryType = perfEntries && perfEntries[0] && perfEntries[0].type,
        navigationType = perf && perf.navigation && perf.navigation.type;
      if (
        historyTraversal ||
        perfEntryType === 'back_forward' ||
        navigationType === 2
      ) {
        window.location.reload();
      }
    };
    window.addEventListener('pageshow', onPageshow);

    return () => {
      window.removeEventListener('pageshow', onPageshow);
      if (cont) cont.pause && cont.pause();
    };
  }, []);

  useMenu(containerRef);
  useHomeSlider(containerRef);

  return containerRef;
}

export default useSliderPage;
