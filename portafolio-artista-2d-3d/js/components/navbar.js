import { apiService } from '../services/apiService.js';

export async function renderNavbar(activePageId) {
  const header = document.getElementById('main-navbar');
  if (!header) return;
  try {
    const [artist, navItems] = await Promise.all([
      apiService.getArtistProfile(),
      apiService.getNavigation()
    ]);
    header.innerHTML = `
      <div class="navbar-container">
        <a href="index.html" class="navbar-brand" aria-label="${artist.brandName}">
          <img src="${artist.logoUrl}" alt="${artist.brandName}" class="navbar-logo" />
        </a>
        <nav class="navbar-links" aria-label="Navegación principal">
          ${navItems.map((item) => `
            <a href="${item.href}" class="nav-link ${item.id === activePageId ? 'active' : ''}">
              ${item.label}
            </a>`).join('')}
        </nav>
      </div>`;
  } catch (err) {
    header.innerHTML = `<div class="navbar-container"><span>Portafolio X</span></div>`;
  }
}
