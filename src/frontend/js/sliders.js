var swiperReview = new Swiper(".testimonials__inner-slider", {
  slidesPerView: 2,
  loop: false,
  centeredSlides: false,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    200: {
      slidesPerView: 1.05,
    },
    440: {
      slidesPerView: 1.3,
    },
    750: {
      slidesPerView: 1.6,
    },
    930: {
      slidesPerView: 2,
    },
  },
});

var swiperFooter = new Swiper(".footer__inner-slider", {
  loop: true,
  effect: "slide",
  loop: true,
  freeMode: true,
  slidesPerView: "auto",
  speed: 11000,
  autoplay: {
    delay: 0,
    pauseOnMouseEnter: false,
    disableOnInteraction: false,
    waitForTransition: false,
    stopOnLastSlide: false,
  },
});
