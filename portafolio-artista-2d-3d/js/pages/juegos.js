import { apiService } from '../services/apiService.js';
import { renderNavbar } from '../components/navbar.js';
import { renderHeroCarousel } from '../components/heroCarousel.js';
import { renderFooter } from '../components/footer.js';

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    renderNavbar('juegos'),
    renderHeroCarousel('juegos'),
    renderFooter()
  ]);

  const games = await apiService.getGameProjects();
  const list = document.getElementById('games-list');

  games.forEach((game) => {
    const card = document.createElement('article');
    card.className = 'game-card-centered';
    card.innerHTML = `
      <div class="game-card-centered__media">
        <img src="${game.thumbnail}" alt="${game.title}" />
      </div>
      <span class="badge-dim">${game.genre} • ${game.engine}</span>
      <h3>${game.title}</h3>
      <div class="game-card-centered__role">${game.role} (${game.year})</div>
      <p>${game.summary}</p>`;
    list.appendChild(card);
  });
});
