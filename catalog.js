const catalogCopy = {
  pt: {
    title: 'Qual vai ser sua próxima descoberta?',
    intro:
      'Um desafio no gelo, uma imagem para montar, uma história para escolher ou um caso para investigar. Encontre o pequeno mundo que combina com você.',
    search: 'Busque um jogo ou tema',
    placeholder: 'Tente “pinguim”, “mistério” ou “leitura”',
    clearSearch: 'Limpar busca',
    filter: 'Explore por experiência',
    categories: {
      all: 'Todos',
      puzzle: 'Quebra-cabeças',
      mystery: 'Investigação',
      stories: 'Histórias',
    },
    results: 'experiências encontradas',
    result: 'experiência encontrada',
    of: 'de',
    emptyTitle: 'Ainda não encontramos esse pequeno mundo.',
    emptyText:
      'Tente outro nome ou tema, ou remova os filtros para explorar todas as experiências.',
    reset: 'Limpar busca e filtros',
    details: 'Conhecer o jogo',
    platform: 'Plataforma',
    availability: 'Disponibilidade',
    pendingPlatform: 'A confirmar',
    pendingStore: 'Link da loja ainda não disponível',
    matches: 'Resultados da busca',
    hooks: {
      pinguliso: 'Para quem gosta de pensar no próximo movimento.',
      deslizai: 'Para quem gosta de montar, descobrir e colecionar.',
      'era-outra-vez': 'Para imaginar e descobrir novos caminhos em família.',
      'misterio-hacks': 'Para quem gosta de seguir pistas e conectar os detalhes.',
    },
  },
  en: {
    title: 'What will you discover next?',
    intro:
      'An icy challenge, a picture to piece together, a story to shape or a case to investigate. Find the little world that suits you.',
    search: 'Search for a game or theme',
    placeholder: 'Try “penguin”, “mystery” or “reading”',
    clearSearch: 'Clear search',
    filter: 'Explore by experience',
    categories: { all: 'All', puzzle: 'Puzzles', mystery: 'Investigation', stories: 'Stories' },
    results: 'experiences found',
    result: 'experience found',
    of: 'of',
    emptyTitle: 'We have not found that little world yet.',
    emptyText: 'Try a different name or theme, or clear the filters to explore every experience.',
    reset: 'Clear search and filters',
    details: 'Explore the game',
    platform: 'Platform',
    availability: 'Availability',
    pendingPlatform: 'To be confirmed',
    pendingStore: 'Store link not yet available',
    matches: 'Search results',
    hooks: {
      pinguliso: 'For those who enjoy planning their next move.',
      deslizai: 'For those who love to build, discover and collect.',
      'era-outra-vez': 'Imagine and discover new paths as a family.',
      'misterio-hacks': 'For those who love following clues and connecting details.',
    },
  },
  es: {
    title: '¿Cuál será tu próximo descubrimiento?',
    intro:
      'Un desafío sobre hielo, una imagen para armar, una historia para elegir o un caso para investigar. Encuentra el pequeño mundo que va contigo.',
    search: 'Busca un juego o tema',
    placeholder: 'Prueba “pingüino”, “misterio” o “lectura”',
    clearSearch: 'Borrar búsqueda',
    filter: 'Explora por experiencia',
    categories: {
      all: 'Todos',
      puzzle: 'Rompecabezas',
      mystery: 'Investigación',
      stories: 'Historias',
    },
    results: 'experiencias encontradas',
    result: 'experiencia encontrada',
    of: 'de',
    emptyTitle: 'Todavía no encontramos ese pequeño mundo.',
    emptyText:
      'Prueba otro nombre o tema, o quita los filtros para explorar todas las experiencias.',
    reset: 'Borrar búsqueda y filtros',
    details: 'Conocer el juego',
    platform: 'Plataforma',
    availability: 'Disponibilidad',
    pendingPlatform: 'Por confirmar',
    pendingStore: 'Enlace de la tienda aún no disponible',
    matches: 'Resultados de la búsqueda',
    hooks: {
      pinguliso: 'Para quienes disfrutan pensando el siguiente movimiento.',
      deslizai: 'Para quienes disfrutan armando, descubriendo y coleccionando.',
      'era-outra-vez': 'Para imaginar y descubrir nuevos caminos en familia.',
      'misterio-hacks': 'Para quienes disfrutan siguiendo pistas y conectando detalles.',
    },
  },
};

// Categories and additional search vocabulary supplement the visible app content.
const catalogMetadata = {
  pinguliso: {
    category: 'puzzle',
    keywords:
      'pinguim penguin pingüino gelo ice hielo ofurô banho bath lógica logic quebra-cabeça puzzle rompecabezas',
  },
  deslizai: {
    category: 'puzzle',
    keywords:
      'panda animais animals animales dinossauros dinosaurs dinosaurios espaço space espacio natureza nature naturaleza peças tiles piezas quebra-cabeça puzzle rompecabezas',
  },
  'era-outra-vez': {
    category: 'stories',
    keywords:
      'leitura reading lectura história story stories cuento contos família family familia livro book libro infantil children niños escolhas choices decisiones',
  },
  'misterio-hacks': {
    category: 'mystery',
    keywords:
      'mistério mystery misterio detetive detective investigação investigation investigación pistas clues dedução deduction deducción viagem travel viajes',
  },
};
const catalogState = { query: '', category: 'all' };
const normalizeSearch = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

function filteredCatalogGames() {
  const tokens = normalizeSearch(catalogState.query).split(/\s+/).filter(Boolean);
  return games.filter((game) => {
    const metadata = catalogMetadata[game.id];
    if (catalogState.category !== 'all' && metadata.category !== catalogState.category)
      return false;
    const detail = gameDetails[game.id];
    const searchable = normalizeSearch(
      [
        game.name,
        game.id,
        tr(game.short),
        tr(game.desc),
        ...tr(game.features),
        ...game.tags.map(t),
        tr(detail.genre),
        tr(detail.about),
        tr(detail.extra),
        catalogCopy[lang].hooks[game.id],
        metadata.keywords,
      ].join(' '),
    );
    return tokens.every((token) => searchable.includes(token));
  });
}

function catalogGameCard(game) {
  const copy = catalogCopy[lang];
  const detail = gameDetails[game.id];
  return /* HTML */ `
    <article class="catalog-card">
      <img
        class="catalog-cover"
        src="assets/${game.cover}-cover.webp"
        alt=""
        width="1672"
        height="941"
        loading="lazy"
      />
      <div class="catalog-card-content">
        <span class="catalog-genre">${tr(detail.genre)}</span>
        <h2><a href="${routeUrl(`/jogos/${game.id}`)}">${game.name}</a></h2>
        <p class="catalog-hook">${copy.hooks[game.id]}</p>
        <p class="catalog-description">${tr(game.short)}</p>
        <div class="catalog-tags">
          ${tr(game.features)
            .slice(0, 2)
            .map(
              (feature) => /* HTML */ `
                <span>${feature}</span>
              `,
            )
            .join('')}
        </div>
        <dl class="catalog-facts">
          <div>
            <dt>${copy.platform}</dt>
            <dd>${detail.platform || copy.pendingPlatform}</dd>
          </div>
          <div>
            <dt>${copy.availability}</dt>
            <dd>${copy.pendingStore}</dd>
          </div>
        </dl>
        <a
          class="catalog-open"
          href="${routeUrl(`/jogos/${game.id}`)}"
          aria-label="${escapeHTML(copy.details + ': ' + game.name)}"
        >
          ${copy.details}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  `;
}

function catalogResults() {
  const found = filteredCatalogGames();
  const copy = catalogCopy[lang];
  return found.length
    ? `<div class="catalog-grid">${found.map(catalogGameCard).join('')}</div>`
    : `<div class="catalog-empty"><span aria-hidden="true">✧</span><h2>${copy.emptyTitle}</h2><p>${copy.emptyText}</p><button class="catalog-reset" type="button" data-catalog-reset>${copy.reset}</button></div>`;
}

function catalogCount() {
  const count = filteredCatalogGames().length;
  return `${count} ${catalogCopy[lang][count === 1 ? 'result' : 'results']}`;
}

function renderCatalog() {
  const copy = catalogCopy[lang];
  const active = Boolean(catalogState.query || catalogState.category !== 'all');
  return /* HTML */ `
    <section class="page catalog-page" aria-labelledby="catalog-title">
      <header class="catalog-header">
        <p class="catalog-eyebrow">${t('games')} · STUDH.IO</p>
        <h1 id="catalog-title">${copy.title}</h1>
        <p>${copy.intro}</p>
      </header>
      <div class="catalog-tools">
        <form role="search" class="catalog-search">
          <label for="catalog-search">${copy.search}</label>
          <div class="catalog-search-field">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              id="catalog-search"
              name="q"
              autocomplete="off"
              maxlength="150"
              placeholder="${escapeHTML(copy.placeholder)}"
              value="${escapeHTML(catalogState.query)}"
              aria-controls="catalog-results"
            />
            <button
              class="catalog-clear"
              type="button"
              aria-label="${copy.clearSearch}"
              ${catalogState.query ? '' : 'hidden'}
            >
              ✕
            </button>
          </div>
        </form>
        <div class="catalog-filter-group" role="group" aria-label="${copy.filter}">
          ${Object.entries(copy.categories)
            .map(
              ([key, label]) => /* HTML */ `
                <button
                  type="button"
                  class="catalog-filter"
                  data-category="${key}"
                  aria-pressed="${catalogState.category === key}"
                >
                  ${label}
                  <span aria-hidden="true">
                    ${key === 'all' ? games.length : games.filter((game) => catalogMetadata[game.id].category === key).length}
                  </span>
                </button>
              `,
            )
            .join('')}
        </div>
      </div>
      <div class="catalog-results-bar">
        <p id="catalog-count" role="status" aria-live="polite" aria-atomic="true">
          ${catalogCount()}
        </p>
        <button class="catalog-reset" type="button" data-catalog-reset ${active ? '' : 'hidden'}>
          ${copy.reset}
        </button>
      </div>
      <div id="catalog-results" aria-label="${copy.matches}">${catalogResults()}</div>
    </section>
  `;
}

function bindCatalog() {
  const page = document.querySelector('.catalog-page');
  if (!page) return;
  const input = page.querySelector('#catalog-search');
  const clear = page.querySelector('.catalog-clear');
  const update = () => {
    // Only replace results; keep the active input, caret and filter buttons intact.
    page.querySelector('#catalog-results').innerHTML = catalogResults();
    page.querySelector('#catalog-count').textContent = catalogCount();
    clear.hidden = !catalogState.query;
    page.querySelector('.catalog-results-bar [data-catalog-reset]').hidden =
      !catalogState.query && catalogState.category === 'all';
    page
      .querySelectorAll('[data-category]')
      .forEach((button) =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.category === catalogState.category),
        ),
      );
  };
  const search = () => {
    catalogState.query = input.value;
    update();
  };
  input.addEventListener('input', search);
  page.querySelector('form').addEventListener('submit', (event) => event.preventDefault());
  clear.addEventListener('click', () => {
    input.value = '';
    search();
    input.focus();
  });
  page.addEventListener('click', (event) => {
    const category = event.target.closest('[data-category]');
    if (category) {
      catalogState.category = category.dataset.category;
      update();
    }
    if (event.target.closest('[data-catalog-reset]')) {
      catalogState.query = '';
      catalogState.category = 'all';
      input.value = '';
      update();
      input.focus();
    }
  });
}
