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