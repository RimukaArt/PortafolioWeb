import { apiService } from '../services/apiService.js';

export async function renderFooter() {
  const footer = document.getElementById('main-footer');
  if (!footer) return;
  try {
    const artist = await apiService.getArtistProfile();
    footer.innerHTML = `
      <div class="footer-container">
        <p>${artist.fullName} — ${artist.role}</p>
        <div class="footer-socials">
          ${artist.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join('')}
        </div>
      </div>`;
  } catch (e) {
    footer.innerHTML = `<div class="footer-container"><p>Portafolio 2D & 3D</p></div>`;
  }
}
