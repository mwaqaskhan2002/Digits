
// Swiper for compannies
const swiper = new Swiper(".companies", {
  loop: true,
  slidesPerView: 6,
  spaceBetween: 30,
  speed: 1500,
  autoplay: {
  delay: 0, // continuous, no waiting between slides
  disableOnInteraction: false,
    },
  allowTouchMove: false,
  freeMode: true,
  freeModeMomentum: false,
  pauseOnMousehover: true,
  breakpoints: {
    0: { slidesPerView: 2 },
    768: { slidesPerView: 4 },
    1024: { slidesPerView: 6 },
  },
});

const swiperEl = document.querySelector(".companies");
swiperEl.addEventListener("mouseenter", () => swiper.autoplay.stop());
swiperEl.addEventListener("mouseleave", () => swiper.autoplay.start());



// Swiper for Logos

const swiperLogos = new Swiper(".logos", {
  loop: true,
  slidesPerView: 6,
  spaceBetween: 30,
  speed: 1500,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  allowTouchMove: false,
  freeMode: true,
  freeModeMomentum: false,
  breakpoints: {
    0: { slidesPerView: 2 },
    768: { slidesPerView: 4 },
    1024: { slidesPerView: 6 },
  },
});

const logosEl = document.querySelector(".logos");
logosEl.addEventListener("mouseenter", () => swiperLogos.autoplay.stop());
logosEl.addEventListener("mouseleave", () => swiperLogos.autoplay.start());

