import { apiService } from '../services/apiService.js';

export async function renderSoftwareSkills(containerId = 'software-skills-grid') {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  const skills = await apiService.getSoftwareSkills();
  if (!skills.length) return;

  grid.innerHTML = skills.map((sw) => `
    <article
      class="skill-hover-card"
      tabindex="0"
      style="--sw-color: ${sw.accentColor || '#d946ef'}; --sw-level: ${sw.level}%;"
      aria-label="${sw.name} - Nivel ${sw.levelLabel} (${sw.level}%)"
    >
      <div class="skill-card__front">
        <div class="skill-card__badge">${sw.shortCode || sw.name.slice(0, 2).toUpperCase()}</div>
        <div class="skill-card__titles">
          <h3>${sw.name}</h3>
          <span>${sw.category}</span>
        </div>
      </div>

      <div class="skill-card__meter">
        <div class="skill-card__meter-top">
          <span class="skill-card__level-label">${sw.levelLabel}</span>
          <span class="skill-card__percent">${sw.level}%</span>
        </div>
        <div class="skill-card__track">
          <div class="skill-card__fill"></div>
        </div>
      </div>

      <div class="skill-card__hover-drawer">
        <div>
          <div class="drawer-header">
            <strong>${sw.name}</strong>
            <span class="drawer-pill">${sw.levelLabel}</span>
          </div>
          <p class="drawer-desc">${sw.details}</p>
        </div>
        <div class="drawer-bar-wrap">
          <div class="skill-card__track">
            <div class="skill-card__fill"></div>
          </div>
          <span>${sw.level}%</span>
        </div>
      </div>
    </article>
  `).join('');
}
