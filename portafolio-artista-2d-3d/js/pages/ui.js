import { apiService } from '../services/apiService.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHeroCarousel } from '../components/heroCarousel.js';
import { renderFooter } from '../components/footer.js';

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    renderNavbar('ui'),
    renderHeroCarousel('ui'),
    renderFooter()
  ]);

  const uiProjects = await apiService.getUiProjects();
  const list = document.getElementById('ui-list');

  uiProjects.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'ui-row';
    row.innerHTML = `
      <div class="ui-row__media">
        <img src="${item.thumbnail}" alt="${item.title}" />
      </div>
      <div class="ui-row__content">
        <span class="badge-dim">${item.category} • ${item.year}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="project-card__tags">
          ${item.software.map((sw) => `<span class="badge-sw">${sw}</span>`).join('')}
        </div>
      </div>`;
    list.appendChild(row);
  });
});
