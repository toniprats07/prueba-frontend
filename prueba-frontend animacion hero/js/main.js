
const hero = document.querySelector('.mdlhero');
const video = document.querySelector('.mdlvideo');
const videoSection = document.querySelector('.mdlvideo');
const section3 = document.querySelector('.mdlvideo2');
const overlay = document.querySelector('.mdlvideo__overlay');
const steps = document.querySelectorAll('.step');
const progressBar = document.querySelector('.progress__bar');

let vh = window.innerHeight;
let vw = window.innerWidth;

const MOBILE = window.matchMedia("(max-width: 768px)").matches;

window.addEventListener('resize', () => {
  vh = window.innerHeight;
  vw = window.innerWidth;
});

/* =========================
   SWIPER
========================= */
if (hero) {
  const slider = hero.querySelector('.swiper');

  if (hero.querySelectorAll('.swiper-slide').length > 1) {
    new Swiper(slider, {
      loop: true,
      autoplay: { delay: 5000 },
      navigation: {
        nextEl: hero.querySelector('.swiper-button-next'),
        prevEl: hero.querySelector('.swiper-button-prev'),
      },
    });
  }
}

/* =========================
   SCROLL SYSTEM
========================= */

window.addEventListener('scroll', () => {

  const scrollY = window.scrollY;

  /* =========================
     HERO (0 → 1)
  ========================= */

  let heroRange = MOBILE ? vh * 1.2 : vh;

  let p1 = scrollY / heroRange;
  p1 = Math.max(0, Math.min(p1, 1));

  if (hero) {
    const heroMove = MOBILE ? 520 : 140;
    hero.style.transform = `translateY(-${p1 * heroMove}vh)`;
  }

  /* =========================
     VIDEO (1 → 2)
  ========================= */
   let videoRange = vh;
  if (MOBILE && videoSection) {
    videoRange = videoSection.offsetHeight;
  }

  let p2 = (scrollY - heroRange) / vh;
  p2 = Math.max(0, Math.min(p2, 1));

   if (overlay) {

    const base = MOBILE ? 60 : 120;
    const grow = MOBILE ? 500 : 300;

    const size = base + (p2 * grow);

    overlay.style.webkitMaskSize = `${size}%`;
    overlay.style.maskSize = `${size}%`;
  }

  if (video) {
    const scale = 1 + (p2 * (MOBILE ? 0.4 : 0.3));

    video.style.transform = `scale(${scale})`;
    video.style.opacity = 1 - p2;

     if (p2 >= 0.95) {
      videoSection.style.pointerEvents = 'none';
      videoSection.style.zIndex = '-1'; 
    } else {
      videoSection.style.pointerEvents = 'auto';
      videoSection.style.zIndex = '2';
    }
  }


  /* =========================
     SECCIÓN 3 (2 → 3)
  ========================= */

  let p3 = (scrollY - heroRange - videoRange) / vh;
  p3 = Math.max(0, Math.min(p3, 1));
});


/* =========================
   STEPS + PROGRESS BAR
========================= */

window.addEventListener('scroll', () => {

  if (!section3 || MOBILE) return;

  const rect = section3.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  const progress = Math.min(
    Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0),
    1
  );

  const totalSteps = steps.length;
  const currentStep = Math.floor(progress * totalSteps);

  steps.forEach((step, index) => {
    step.classList.toggle('active', index === currentStep);
  });

  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }
});