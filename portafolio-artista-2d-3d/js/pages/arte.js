import { apiService } from '../services/apiService.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHeroCarousel } from '../components/heroCarousel.js';
import { renderFooter } from '../components/footer.js';
import { createProjectCard } from '../components/projectCard.js';
import { initLightboxModal } from '../components/lightboxModal.js';

const CATEGORY_ORDER = {
  '2D': ['concept art', 'Line art', 'Render'],
  '3D': ['concept art', 'Escenarios', 'Personajes', 'Assets', 'Escultura', 'Renders']
};

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    renderNavbar('arte'),
    renderHeroCarousel('arte'),
    renderFooter()
  ]);
  const openModal = initLightboxModal();

  const container = document.getElementById('arte-categories-container');
  const buttons = document.querySelectorAll('.toggle-pill');

  async function renderDimension(dimension) {
    container.innerHTML = '';
    const projects = await apiService.getArtProjectsByDimension(dimension);
    const categories = CATEGORY_ORDER[dimension] || [];

    categories.forEach((catName) => {
      const items = projects.filter((p) => p.category.toLowerCase() === catName.toLowerCase());
      if (!items.length) return;

      const block = document.createElement('section');
      block.className = 'category-block';

      const heading = document.createElement('h2');
      heading.className = 'section-heading';
      heading.textContent = catName;
      block.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = dimension === '3D' && catName.toLowerCase() === 'escultura'
        ? 'grid-stack-wide'
        : 'grid-2x2';

      items.forEach((proj) => grid.appendChild(createProjectCard(proj, openModal)));
      block.appendChild(grid);
      container.appendChild(block);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderDimension(btn.dataset.dim);
    });
  });

  await renderDimension('2D');
});
