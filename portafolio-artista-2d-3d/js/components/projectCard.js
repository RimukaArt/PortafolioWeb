export function createProjectCard(project, onSelectCallback) {
  const article = document.createElement('article');
  article.className = `project-card ${project.aspectRatio === 'wide' ? 'project-card--wide' : ''}`;
  article.tabIndex = 0;

  const softwareBadges = (project.software || [])
    .map((sw) => `<span class="badge-sw">${sw}</span>`)
    .join('');

  article.innerHTML = `
    <div class="project-card__media">
      <img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />
      <div class="project-card__overlay">
        <span class="overlay-cta">Ver detalle</span>
      </div>
    </div>
    <div class="project-card__body">
      <div class="project-card__meta">
        <span class="badge-dim">${project.dimension} • ${project.category}</span>
        <span class="project-year">${project.year}</span>
      </div>
      <h3 class="project-card__title">${project.title}</h3>
      <div class="project-card__tags">${softwareBadges}</div>
    </div>`;

  const handleOpen = () => {
    if (typeof onSelectCallback === 'function') onSelectCallback(project);
  };
  article.addEventListener('click', handleOpen);
  article.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  });
  return article;
}
