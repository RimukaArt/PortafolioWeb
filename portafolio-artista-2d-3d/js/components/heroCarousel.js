import { apiService } from '../services/apiService.js';

export async function renderHeroCarousel(sectionId) {
  const container = document.getElementById('hero-carousel');
  if (!container) return;

  const slides = await apiService.getCarouselSlides(sectionId);
  if (!slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  container.innerHTML = `
    <div class="carousel-track">
      ${slides.map((s, idx) => `
        <div class="carousel-slide" aria-hidden="${idx !== 0}">
          <img src="${s.image}" alt="${s.title}" />
          <div class="carousel-slide__caption">
            <span class="carousel-slide__eyebrow">${s.eyebrow || ''}</span>
            <h2 class="carousel-slide__title">${s.title || ''}</h2>
            <p class="carousel-slide__subtitle">${s.subtitle || ''}</p>
          </div>
        </div>
      `).join('')}
    </div>
    ${slides.length > 1 ? `
      <button class="carousel-btn carousel-btn--prev" aria-label="Anterior">&#10094;</button>
      <button class="carousel-btn carousel-btn--next" aria-label="Siguiente">&#10095;</button>
      <div class="carousel-dots" role="tablist">
        ${slides.map((_, idx) => `
          <button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Ir a diapositiva ${idx + 1}"></button>
        `).join('')}
      </div>
    ` : ''}
  `;

  if (slides.length <= 1) return;

  const track = container.querySelector('.carousel-track');
  const slideEls = container.querySelectorAll('.carousel-slide');
  const dots = container.querySelectorAll('.carousel-dot');
  const prevBtn = container.querySelector('.carousel-btn--prev');
  const nextBtn = container.querySelector('.carousel-btn--next');

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    slideEls.forEach((el, i) => el.setAttribute('aria-hidden', i !== currentIndex));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); startAutoplay(); });
  nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); startAutoplay(); });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.index));
      startAutoplay();
    });
  });

  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}
