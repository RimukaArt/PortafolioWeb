export function initLightboxModal() {
  let modal = document.getElementById('art-lightbox');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'art-lightbox';
    modal.className = 'lightbox hidden';
    modal.innerHTML = `
      <div class="lightbox__backdrop"></div>
      <div class="lightbox__dialog" role="dialog" aria-modal="true">
        <button class="lightbox__close" aria-label="Cerrar">&times;</button>
        <div class="lightbox__content">
          <img id="lb-image" src="" alt="" />
          <div class="lightbox__info">
            <span id="lb-category" class="badge-dim"></span>
            <h2 id="lb-title"></h2>
            <p id="lb-desc"></p>
            <div id="lb-software" class="project-card__tags"></div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);

    const close = () => modal.classList.add('hidden');
    modal.querySelector('.lightbox__close').addEventListener('click', close);
    modal.querySelector('.lightbox__backdrop').addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
    });
  }

  return function openModal(project) {
    modal.querySelector('#lb-image').src = project.thumbnail;
    modal.querySelector('#lb-image').alt = project.title;
    modal.querySelector('#lb-category').textContent = `${project.dimension || ''} • ${project.category || ''}`;
    modal.querySelector('#lb-title').textContent = project.title;
    modal.querySelector('#lb-desc').textContent = project.description || project.summary || '';
    modal.querySelector('#lb-software').innerHTML = (project.software || [])
      .map((sw) => `<span class="badge-sw">${sw}</span>`)
      .join('');
    modal.classList.remove('hidden');
  };
}
