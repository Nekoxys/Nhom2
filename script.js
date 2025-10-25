const toTopButton = document.querySelector('.to-top');
const carouselTrack = document.querySelector('.carousel-track');
const prevButton = document.querySelector('.carousel-control.prev');
const nextButton = document.querySelector('.carousel-control.next');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll('.section-heading, .feature-card, .resource-card, .community-card, .community-quote, .cta-inner')
  .forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

if (toTopButton) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      toTopButton.classList.add('visible');
    } else {
      toTopButton.classList.remove('visible');
    }
  });

  toTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (carouselTrack && prevButton && nextButton) {
  let scrollPosition = 0;
  const cards = Array.from(carouselTrack.children);
  const cardWidth = cards[0].offsetWidth + parseFloat(getComputedStyle(carouselTrack).gap || 0);

  function updateButtons() {
    prevButton.disabled = scrollPosition <= 0;
    const maxScroll = (cards.length - 3) * cardWidth;
    nextButton.disabled = scrollPosition >= maxScroll;
  }

  function scrollCarousel(direction) {
    scrollPosition += direction * cardWidth;
    scrollPosition = Math.max(0, Math.min(scrollPosition, (cards.length - 1) * cardWidth));
    carouselTrack.style.transform = `translateX(-${scrollPosition}px)`;
    updateButtons();
  }

  prevButton.addEventListener('click', () => scrollCarousel(-1));
  nextButton.addEventListener('click', () => scrollCarousel(1));
  updateButtons();
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
  document.documentElement.style.setProperty('--motion', 'none');
}