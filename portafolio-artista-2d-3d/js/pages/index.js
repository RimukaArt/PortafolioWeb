import { apiService } from '../services/apiService.js';
import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { renderSoftwareSkills } from '../components/skillsHover.js';
import { createProjectCard } from '../components/projectCard.js';
import { initLightboxModal } from '../components/lightboxModal.js';

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    renderNavbar('inicio'),
    renderFooter(),
    renderSoftwareSkills('software-skills-grid')
  ]);
  const openModal = initLightboxModal();

  const [artist, featured] = await Promise.all([
    apiService.getArtistProfile(),
    apiService.getFeaturedProjects()
  ]);

  // Hero Full-Screen
  const hero = artist.heroBanner || {};
  document.getElementById('hero-bg-img').src = hero.image || '';
  document.getElementById('hero-eyebrow').textContent = hero.eyebrow || '';
  document.getElementById('hero-artist-name').textContent = artist.fullName;
  document.getElementById('hero-artist-role').textContent = artist.role;
  document.getElementById('hero-artist-tagline').textContent = artist.tagline;
  document.getElementById('hero-cta-primary').textContent = hero.ctaPrimaryLabel || 'Explorar Arte';
  document.getElementById('hero-cta-primary').href = hero.ctaPrimaryHref || 'arte.html';
  document.getElementById('hero-cta-secondary').textContent = hero.ctaSecondaryLabel || 'Proyectos';
  document.getElementById('hero-cta-secondary').href = hero.ctaSecondaryHref || '#featured-section';
  document.getElementById('hero-artwork-title').textContent = hero.highlightTitle || '';

  // Sobre mí
  document.getElementById('artist-role').textContent = artist.role;
  document.getElementById('artist-name-bio').textContent = `Sobre ${artist.fullName}`;
  document.getElementById('artist-bio').textContent = artist.bioShort;
  document.getElementById('artist-avatar-img').src = artist.avatarUrl;

  // Proyectos Destacados
  const grid = document.getElementById('featured-grid');
  featured.slice(0, 4).forEach((project) => {
    grid.appendChild(createProjectCard(project, openModal));
  });
});
