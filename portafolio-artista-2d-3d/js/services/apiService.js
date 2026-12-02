const API_CONFIG = {
  USE_REMOTE_API: false,
  LOCAL_PATHS: {
    config: './data/config.json',
    projects: './data/projects.json'
  },
  REMOTE_BASE_URL: 'https://api.tudominio.com/v1',
  ENDPOINTS: {
    config: '/site-config',
    projects: '/projects'
  }
};

class ApiService {
  constructor() {
    this.cache = new Map();
  }

  async _fetchResource(key) {
    if (this.cache.has(key)) return this.cache.get(key);
    const url = API_CONFIG.USE_REMOTE_API
      ? `${API_CONFIG.REMOTE_BASE_URL}${API_CONFIG.ENDPOINTS[key]}`
      : API_CONFIG.LOCAL_PATHS[key];
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status} al cargar ${key}`);
    const data = await response.json();
    this.cache.set(key, data);
    return data;
  }

  async getSiteConfig() { return this._fetchResource('config'); }
  async getArtistProfile() { return (await this.getSiteConfig()).artist; }
  async getSoftwareSkills() {
    const artist = await this.getArtistProfile();
    return artist.softwareSkills || [];
  }
  async getNavigation() { return (await this.getSiteConfig()).navigation; }
  async getContactInfo() { return (await this.getSiteConfig()).contact || {}; }
  async getCarouselSlides(sectionId = 'arte') {
    const config = await this.getSiteConfig();
    return (config.carousels && config.carousels[sectionId]) || [];
  }
  async getFeaturedProjects() {
    const data = await this._fetchResource('projects');
    return data.projects.filter((item) => item.featured);
  }
  async getArtProjectsByDimension(dimension = '2D') {
    const data = await this._fetchResource('projects');
    return data.projects.filter((item) => item.dimension.toUpperCase() === dimension.toUpperCase());
  }
  async getUiProjects() {
    const data = await this._fetchResource('projects');
    return data.uiShowcase || [];
  }
  async getGameProjects() {
    const data = await this._fetchResource('projects');
    return data.gamesShowcase || [];
  }
}

export const apiService = new ApiService();
