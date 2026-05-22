const state = {
  query: '',
  type: 'movie',
  currentPage: 1,
  totalResults: 0,
  totalPages: 0,
  showingFavorites: false,
  darkMode: true,
}

const $ = ((id) => document.getElementById(id));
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
  modalLoading: $('modal-loading'),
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
    if (this.isFav(movie.imdbID)) {
      this.remove(movie.imdbID); 
      return false;
    } else {
      this.add(movie);
      return true;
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

  list() {
    return Object.values(this.getAll());
  },
};

const ui = {
  showSection(section) {
    const ids = ['loading','error-state','welcome-state','movies-grid','favorites-grid','status-bar','pagination'];
    ids.forEach((id) => {
      const el = $(id);
      if (el) {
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

  buildCard(movie, delay = 0) {
    const isFav = favorites.isFav(movie.imdbID);
    const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : `https://placehold.co/300x450/12121A/444?text=${encodeURIComponent(movie.Title || 'No Title')}`;

    const card = document.createElement('article');
    card.className = 'movie-card relative bg-[#12121A] border border-[#1E1E2E] rounded-xl overflow-hidden cursor-pointer group';
    card.style.animationDelay = `${delay}ms`;
    card.dataset.imdbid = movie.imdbID;

    const titleSafe = this.escHtml(movie.Title || '');
    const yearSafe = this.escHtml(movie.Year || '—');
    const typeSafe = this.escHtml(movie.Type || 'movie');
    const idSafe = this.escHtml(movie.imdbID);
    const posterSafe = this.escHtml(poster);

    card.innerHTML = `
    <div class="relative overflow-hidden" style="aspect-ratio:2/3; background:#12121A">
        <img src="${posterSafe}" alt="${titleSafe}" loading="lazy"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onerror="this.src='https://placehold.co/300x450/12121A/444?text=No+Poster'" />
        <span class="absolute top-2 left-2 bg-black/60 text-gray-200 text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">${yearSafe}</span>
        <span class="absolute top-2 right-2 bg-yellow-400/80 text-[#0A0A0F] text-xs px-2 py-0.5 rounded-full font-medium capitalize backdrop-blur-sm">${typeSafe}</span>
        <button class="fav-btn absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${isFav ? 'bg-[#E8B84B] text-[#0A0A0F]' : 'bg-black/50 text-gray-300 hover:bg-[#E8B84B] hover:text-[#0A0A0F]'}"
          data-imdbid="${idSafe}" data-title="${titleSafe}" data-year="${yearSafe}" data-poster="${posterSafe}" data-type="${typeSafe}"
          title="${isFav ? 'Remove from favorites' : 'Add to favorites'}" aria-label="Toggle favorite">
          <svg class="w-4 h-4 pointer-events-none" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center pointer-events-none">
          <span class="text-white text-xs font-medium tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm">View Details</span>
        </div>
      </div>
      <div class="p-3">
        <h3 class="text-sm font-medium text-gray-100 leading-tight group-hover:text-[#E8B84B] transition-colors" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${titleSafe}</h3>
      </div>`;
      return card;
  },

  renderCards(movies, targetEl) {
    targetEl.innerHTML = '';
    movies.forEach((movie, i) => {
      const card = this.buildCard(movie, i * 55);
      targetEl.appendChild(card);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add('visible')
        });
      });
    });
  },

  renderPagination(current, total) {
    els.prevBtn.disabled = current <= 1;
    els.nextBtn.disabled = current >= total;
    els.pageNumbers.innerHTML = '';
    this.pageRange(current, total).forEach((n) => {
      if (n === '...') {
        const dot = document.createElement('span');
        dot.className = 'px-2 text-gray-500 self-center text-sm';
        dot.textContent = '...';
        els.pageNumbers.appendChild(dot);
        return;
      }
      const btn = document.createElement('button');
      btn.textContent = n;
      btn.dataset.page = n;
      btn.className = `w-9 h-9 rounded-lg text-sm transition-all border ${n === current ? 'bg-[#E8B84B] text-[#0A0A0F] border-[#E8B84B]' : 'border-[#1E1E2E] text-gray-400 hover:border-[#E8B84B] hover:text-[#E8B84B]'}`;
      btn.addEventListener('click', () => {
        goToPage(n)
      });
      els.pageNumbers.appendChild(btn);
    });
  },

  pageRange(current, total) {
    if (total <= 7) {
      return Array.from({length: total}, (_, i) => i + 1);
    }
    const pages = [1];
    if (current > 3) {
      pages.push('...');
    }
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++){
      pages.push(i);
    }
    if (current < total - 2){
      pages.push('...')
    }
    pages.push(total);
    return pages;
  },

  async openModal(imdbID) {
    els.modalBackdrop.classList.remove('hidden');
    els.modalBackdrop.style.display = 'flex';
    els.modalLoading.classList.remove('hidden');
    els.modalContent.classList.add('hidden');
    document.body.style.overflow = 'hidden';

    try {
      const data = await api.getDetails(imdbID);
      if (data.Response === 'False') {
        throw new Error(data.Error || 'Not found');
      }
      els.modalContent.innerHTML = this.buildModalHTML(data);
      els.modalLoading.classList.add('hidden');
      els.modalContent.classList.remove('hidden');

      const modalFavBtn = els.modalContent.querySelector('.modal-fav-btn');
      if (modalFavBtn) {
        modalFavBtn.addEventListener('click', () => {
          const movie = {imdbID: data.imdbID, Title: data.Title, Year: data.Year, Poster: data.Poster, Type: data.Type};
          const nowFav = favorites.toggle(movie);
          updateFavBtnUI(modalFavBtn, nowFav, true);
          document.querySelectorAll(`.fav-btn[data-imdbid="${data.imdbID}"]`).forEach((b) => {
            updateFavBtnUI(b, nowFav, false)
          });
        });
      }
    } catch (err) {
      els.modalLoading.innerHTML = `<div class="text-center py-10"><div class="text-4xl mb-3">⚠️</div><p class="text-gray-400 text-sm">${this.escHtml(err.message)}</p></div>`;
    }
  },

  closeModal() {
    els.modalBackdrop.classList.add('hidden');
    els.modalBackdrop.style.display = 'none';
    document.body.style.overflow = '';
    els.modalContent.innerHTML = '';
    els.modalContent.classList.add('hidden');
    els.modalLoading.classList.remove('hidden');
    els.modalLoading.innerHTML = `
      <div class="flex flex-col items-center justify-center py-20 gap-4">
        <div class="w-8 h-8 border-2 border-[#1E1E2E] border-t-[#E8B84B] rounded-full spinner"></div>
        <p class="text-gray-500 text-xs tracking-widest uppercase">Loading details…</p>
      </div>`;
  },

  buildModalHTML(d) {
    const isFav = favorites.isFav(d.imdbID);
    const poster = d.Poster && d.Poster !== 'N/A' ? d.Poster : null;
    const rating = d.imdbRating && d.imdbRating !== 'N/A' ? parseFloat(d.imdbRating) : null;
    const extraRatings = (d.Ratings || []).filter((r) => r.Source !== 'Internet Movie Database');

    return `
      <div class="flex flex-col sm:flex-row gap-6 p-6">
        ${poster ? `
          <div class="flex-shrink-0 w-full sm:w-40 rounded-xl overflow-hidden border border-[#1E1E2E]">
            <img src="${this.escHtml(poster)}" alt="${this.escHtml(d.Title)}" class="w-full object-cover" />
          </div>` : ''}
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-3 mb-1">
            <h2 class="font-display text-3xl text-gray-100 tracking-wider leading-tight">${this.escHtml(d.Title)}</h2>
            <button class="modal-fav-btn flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all border ${isFav ? 'bg-[#E8B84B] text-[#0A0A0F] border-[#E8B84B]' : 'border-[#1E1E2E] text-gray-400 hover:border-[#E8B84B] hover:text-[#E8B84B]'}"
              title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
              <svg class="w-4 h-4 pointer-events-none" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>
          <div class="flex flex-wrap gap-2 mb-4 text-xs">
            ${d.Year ? `<span class="px-2 py-0.5 rounded-full bg-[#1E1E2E] text-gray-300">${this.escHtml(d.Year)}</span>` : ''}
            ${d.Runtime && d.Runtime !== 'N/A' ? `<span class="px-2 py-0.5 rounded-full bg-[#1E1E2E] text-gray-300">⏱ ${this.escHtml(d.Runtime)}</span>` : ''}
            ${d.Rated && d.Rated !== 'N/A' ? `<span class="px-2 py-0.5 rounded-full bg-[#1E1E2E] text-gray-300">${this.escHtml(d.Rated)}</span>` : ''}
            ${d.Type ? `<span class="px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-400 capitalize">${this.escHtml(d.Type)}</span>` : ''}
          </div>
          ${rating ? `
            <div class="flex items-center gap-2 mb-4">
              <span class="text-2xl font-display text-[#E8B84B] tracking-widest">${rating.toFixed(1)}</span>
              <div class="flex gap-0.5">${this.ratingToStars(rating)}</div>
              ${d.imdbVotes && d.imdbVotes !== 'N/A' ? `<span class="text-gray-500 text-xs">(${d.imdbVotes} votes)</span>` : ''}
            </div>` : ''}
          ${extraRatings.length ? `
            <div class="flex flex-wrap gap-3 mb-4">
              ${extraRatings.map(r => `<div class="text-xs"><span class="text-gray-500">${this.escHtml(r.Source)}</span><span class="ml-1 text-gray-200 font-medium">${this.escHtml(r.Value)}</span></div>`).join('')}
            </div>` : ''}
          ${d.Genre && d.Genre !== 'N/A' ? `
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${d.Genre.split(',').map(g => `<span class="px-2 py-0.5 rounded-full bg-[#1E1E2E] text-gray-300 text-xs">${this.escHtml(g.trim())}</span>`).join('')}
            </div>` : ''}
        </div>
      </div>
      ${d.Plot && d.Plot !== 'N/A' ? `
        <div class="px-6 pb-4">
          <h3 class="text-xs text-gray-500 uppercase tracking-widest mb-2">Plot</h3>
          <p class="text-gray-300 text-sm leading-relaxed">${this.escHtml(d.Plot)}</p>
        </div>` : ''}
      <div class="px-6 pb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#1E1E2E] pt-5 mt-2">
        ${this.detailRow('Director', d.Director)}
        ${this.detailRow('Writers', d.Writer)}
        ${this.detailRow('Actors', d.Actors)}
        ${this.detailRow('Country', d.Country)}
        ${this.detailRow('Language', d.Language)}
        ${this.detailRow('Released', d.Released)}
        ${this.detailRow('Box Office', d.BoxOffice)}
        ${this.detailRow('Awards', d.Awards)}
      </div>
      <div class="px-6 pb-6 flex justify-end">
        <a href="https://www.imdb.com/title/${this.escHtml(d.imdbID)}/" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-xs text-[#E8B84B] hover:underline">
          View on IMDb
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        </a>
      </div>`;
  },

  detailRow(label, value) {
    if (!value || value === 'N/A'){
      return '';
    }
    return `<div><span class="text-gray-500 text-xs uppercase tracking-wider block mb-0.5">${label}</span><span class="text-gray-200">${this.escHtml(value)}</span></div>`;
  },

  ratingToStars(rating) {
    const filled = Math.round(rating / 2);
    return Array.from({ length: 5 }, (_, i) => 
      `<svg class="w-3.5 h-3.5 ${i < filled ? 'text-[#E8B84B]' : 'text-[#2D2D3E]'}" fill="currentColor" viewBox="0 0 20 20">
         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
       </svg>`).join('');
    },

    setError(title, msg, icon = '🎬') {
      $('error-icon').textContent = icon;
      $('error-title').textContent = title;
      $('error-msg').textContent = msg;
      this.showSection('error');
    },

    escHtml(str) {
      if (!str) {
        return '';
      }
      return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    },
};

function updateFavBtnUI(btn, isFav, isModal = false) {
  if (isFav) {
    btn.style.background = '#E8B84B';
    btn.style.color = '#0A0A0F';
    btn.style.borderColor = '#E8B84B';
    btn.title = 'Remove from favorites';
  } else {
    btn.style.background = isModal ? 'transparent' : 'rgba(0,0,0,0.5)';
    btn.style.color = '#9CA3AF';
    btn.style.borderColor = '#1E1E2E';
    btn.title = 'Add to favorites';
  }
  const svg = btn.querySelector('svg');
  if (svg) {
    svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
  }
}

async function performSearch(query, page = 1) {
  if (!query.trim()) {
    return;
  }
  state.query = query.trim();
  state.currentPage = page;
  state.showingFavorites = false;
  ui.showSection('loading');

  try {
    const data = await api.search(state.query, state.type, page);

    if (data.Response === 'False') {
      const msg = data.Error || 'No results found';
      if (msg.toLowerCase().includes('not found') || msg.toLowerCase().includes('too many')) {
        ui.setError('No Results Found', `No matches for "${state.query}". Try a different title.`, '🔍');
      } else if (msg.toLowerCase().includes('key') || msg.toLowerCase().includes('limit')) {
        ui.setError('API Key Required', 'The demo key has hit its daily limit. Get a free key at omdbapi.com and update CONFIG.API_KEY in script.js.', '🔑');
      } else {
        ui.setError('Something went wrong', msg, '⚠️');
      }
      return;
    }

    state.totalResults = parseInt(data.totalResults, 10) || 0;
    state.totalPages = Math.ceil(state.totalResults / CONFIG.RESULTS_PER_PAGE);

    ui.showSection('results');
    ui.renderCards(data.Search, els.moviesGrid);

    const start = (page - 1) * CONFIG.RESULTS_PER_PAGE + 1;
    const end = Math.min(page * CONFIG.RESULTS_PER_PAGE, state.totalResults);
    els.resultCount.textContent = `Showing ${start}–${end} of ${state.totalResults.toLocaleString()} results for "${state.query}"`;
    els.pageInfo.textContent = `Page ${page} of ${state.totalPages}`;

    if (state.totalPages > 1) {
      ui.renderPagination(page, state.totalPages);
      els.pagination.classList.remove('hidden');
      els.pagination.style.display = 'flex';
    } else {
      els.pagination.classList.add('hidden');
    }

    els.moviesGrid.scrollIntoView({behavior: 'smooth', block: 'start'});
  } catch (err) {
    console.log('Search error:', err);
    ui.setError('Network Error', 'Could not reach the OMDb API. Check your connection and try again.', '🌐');
  }
}

function goToPage(page) {
  if (page < 1 || page > state.totalPages) {
    return;
  }
  performSearch(state.query, page);
}

function showFavorites() {
  state.showingFavorites = true;
  ui.showSection('favorites');
  const favList = favorites.list();
  if (!favList.length) {
    els.favCards.innerHTML = '';
    els.favEmpty.classList.remove('hidden');
  } else {
    els.favEmpty.classList.add('hidden');
    ui.renderCards(favList, els.favCards);
  }
}

els.searchBtn.addEventListener('click', () => {
  performSearch(els.searchInput.value);
});

els.searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    performSearch(els.searchInput.value);
  }
});

els.prevBtn.addEventListener('click', () => {
  goToPage(state.currentPage - 1)
});

els.nextBtn.addEventListener('click', () => {
  goToPage(state.currentPage + 1)
});

els.modalClose.addEventListener('click', () => {
  ui.closeModal();
});

els.modalBackdrop.addEventListener('click', (e) => {
  if (e.target === els.modalBackdrop) {
    ui.closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape'){
    ui.closeModal();
  }
});

document.querySelectorAll('.type-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-chip').forEach((b) => {
      b.classList.remove('active-chip');
      b.style.borderColor = '#1E1E2E';
      b.style.color = '#9CA3AF';
      b.style.background = 'transparent';
    });
    btn.classList.add('active-chip');
    btn.style.borderColor = '#E8B84B';
    btn.style.color = '#E8B84B';
    btn.style.background = 'rgba(232,184,75,0.1)';
    state.type = btn.dataset.type;
    if (state.query) {
      performSearch(state.query, 1);
    }
  });
});

document.querySelectorAll('.quick-search').forEach ((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.textContent.trim();
    els.searchInput.value = q;
    performSearch(q);
  });
});

document.addEventListener('click', (e) => {
  const favBtn = e.target.closest('.fav-btn');
  if (favBtn) {
    e.stopPropagation();
    const movie = {
      imdbID: favBtn.dataset.imdbid,
      Title: favBtn.dataset.title,
      Year: favBtn.dataset.year,
      Poster: favBtn.dataset.poster,
      Type: favBtn.dataset.type,
    };
    const nowFav = favorites.toggle(movie);
    updateFavBtnUI(favBtn, nowFav, false);
    document.querySelectorAll(`.fav-btn[data-imdbid="${movie.imdbID}"]`).forEach((b) => {
      if (b !== favBtn) {
        updateFavBtnUI(b, nowFav, false);
      }
    });
    if (state.showingFavorites) {
      showFavorites();
    }
    return;
  }

  const card = e.target.closest('.movie-card');
  if (card && card.dataset.imdbid) {
    ui.openModal(card.dataset.imdbid);
  }
});

els.favToggleBtn.addEventListener('click', () => {
  if (state.showingFavorites) {
    state.showingFavorites = false;
    if (state.query) {
      performSearch(state.query, state.currentPage);
    } else {
      ui.showSection('welcome');
    }
  } else {
    showFavorites();
  }
});

els.logoBtn.addEventListener('click', () => {
  state.showingFavorites = false;
  state.query = '';
  els.searchInput.value = '';
  ui.showSection('welcome');
});

els.darkToggle.addEventListener('click', () => {
  state.darkMode = !state.darkMode;
  document.documentElement.classList.toggle('dark', state.darkMode);
  els.iconMoon.classList.toggle('hidden', !state.darkMode);
  els.iconSun.classList.toggle('hidden', state.darkMode);
  document.body.style.background = state.darkMode ? '#0A0A0F' : '#F0EBE0';
  document.body.style.removeProperty('color');
  localStorage.setItem('cinesearch_dark', String(state.darkMode));
});

(function init() {
  favorites.updateBadge();
  ui.showSection('welcome');

  const saved = localStorage.getItem('cinesearch_dark');
  if (saved === 'false') {
    state.darkMode = false;
    document.documentElement.classList.remove('dark');
    els.iconMoon.classList.add('hidden');
    els.iconSun.classList.remove('hidden');
    document.body.style.background = '#F0EBE0';
    document.body.style.color = '#1a1a2e';
  }
}) ();