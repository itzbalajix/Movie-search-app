const state = {
  query: '',
  type: 'movie',
  currentPage: 1,
  totalResults: 0,
  totalPages: 0,
  showingFavorites: false,
  darkMode: true,
}

const $ = ((id) => {document.getElementById(id)});
const els = {
  searchInput: $('search-input'),
  searchBtn: $('search-btn'),
  moviesGrid: $('movies-grid'),
  loading: $('loading'),
  errorState: $('error-state'),
  welcomeState: $('welcome-state'),
  statusBar: $('status-bar'),
  resultCount: $('result-count'),
  pageInfo: $('page-info'),
  pagination: $('pagination'),
  prevBtn: $('prev-btn'),
  nextBtn: $('next-btn'),
  pageNumbers: $('page-numbers'),
  modalBackdrop: $('modal-backdrop'),
  modalBox: $('modal-box'),
  modalLoading: $('modal-backdrop'),
  modalContent: $('modal-content'),
  modalClose: $('modal-close'),
  favToggleBtn: $('fav-toggle-btn'),
  favCount: $('fav-count'),
  favoritesGrid: $('favorites-grid'),
  favCards: $('fav-cards'),
  favEmpty: $('fav-empty'),
  darkToggle: $('dark-toggle'),
  iconMoon: $('icon-moon'),
  iconSun: $('icon-sun'),
  logoBtn: $('logo-btn'),
};


const api = {
  async search(query, type, page = 1){
    const params = new URLSearchParams({
      apikey: CONFIG.API_KEY,
      s: query,
      page,
      ...(type && {type}),
    });
    const res = await fetch(`${CONFIG.BASE_URL}?${params}`);
    if (!res.ok) throw new Error(`Network: ${res.status}`);
    return res.json();
  },

  async getDetails(imdbID) {
    const params = new URLSearchParams({
      apikey: CONFIG.API_KEY,
      i: imdbID,
      plot: 'full',
    });
    const res = await fetch(`${CONFIG.BASE_URL}?${params}`);
    if (!res.ok) throw new Error(`Network error: ${res.status}`);
    return res.json();
  },
};

const favorites = {
  KEY: 'cinesearch_favorites',

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || {}; 
    } catch {
      return {};
    }
  },

  add(movie) {
    const all = this.getAll();
    all[movie.imdbID] = movie;
    localStorage.setItem(this.KEY, JSON.stringify(all));
    this.updateBadge();
  },

  remove(imdbId) {
    const all = this.getAll();
    delete all[imdbId];
    localStorage.setItem(this.KEY, JSON.stringify(all));
    this.updateBadge();
  },

  toggle(movie) {
    if (this.isFav(movie.imdbId)) {
      this.remove(movie.imdbId); 
      return false;
    }
  },

  isFav(imdbId) {
    return !!this.getAll()[imdbId];
  },

  updateBadge() {
    const count = this.list().length;
    if(count > 0) {
      els.favCount.textContent = count > 9 ? '9+' : count;
      els.favCount.classList.remove('hidden');
      els.favCount.style.display = 'flex';
    } else {
      els.favCount.classList.add('hidden');
      els.favCount.style.display = 'none';
    }
  },
};

const ui = {
  showSection(section) {
    const ids = ['loading','error-state','welcome-state','movies-grid','favorites-grid','status-bar','pagination'];
    ids.forEach((id) => {
      const el = $(id);
      if (id) {
        el.classList.add('hidden');
        el.style.display = '';
      }
    });
    if (section === 'loading') {
      els.loading.classList.remove('hidden');
      els.loading.style.display = 'flex';
    } else if (section === 'error') {
      els.errorState.classList.remove('hidden');
    } else if (section === 'welcome') {
      els.welcomeState.classList.remove('hidden');
    } else if (section === 'results') {
      els.moviesGrid.classList.remove('hidden');
      els.statusBar.classList.remove('hidden');
      els.statusBar.style.display = 'flex';
    } else if (section === 'favorites') {
      els.favoritesGrid.classList.remove('hidden');
    }
  },
}