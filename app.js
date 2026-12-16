const translations = {
  pt: {
    home: 'Início',
    games: 'Jogos e Apps',
    headline1: 'Pequenos mundos.',
    headline2: 'Grandes descobertas.',
    intro:
      'Somos um estúdio independente que cria jogos e histórias interativas para explorar, imaginar e se divertir. Experiências feitas com carinho, para aproveitar no seu próprio ritmo.',
    care: 'Feitos<br>com carinho',
    pace: 'Jogue<br>no seu ritmo',
    end: 'Com começo,<br>meio e fim',
    creations: 'Nossas criações',
    all: 'Conheça todos os jogos e apps →',
    gamesLead: 'Quatro experiências, quatro jeitos de descobrir algo novo.',
    back: '← Voltar aos jogos e apps',
    features: 'O que você encontra',
    gallery: 'Um olhar por dentro',
    store: 'Em breve na Play Store',
    storeNote: 'O link oficial será incluído quando estiver disponível.',
    privacy: 'Política de privacidade',
    privacyPending:
      'A política de privacidade deste aplicativo ainda não foi publicada. Esta página é um espaço reservado e não constitui uma política válida.',
    foot: 'Pequenos mundos. Grandes descobertas.',
    notFound: 'Página não encontrada',
    tagPuzzle: 'Puzzle',
    tagLevels: '50 fases',
    tagCollection: 'Coleções',
    tagChoices: 'Escolhas',
    tagReading: 'Leitura',
    tagMystery: 'Investigação',
    tagTravel: 'Viagens',
  },
  en: {
    home: 'Home',
    games: 'Games & Apps',
    headline1: 'Little worlds.',
    headline2: 'Big discoveries.',
    intro:
      'We are an independent studio creating games and interactive stories to explore, imagine, and enjoy. Thoughtful experiences made with care, at your own pace.',
    care: 'Made<br>with care',
    pace: 'Play<br>at your pace',
    end: 'A beginning,<br>middle & end',
    creations: 'Our creations',
    all: 'Explore all games & apps →',
    gamesLead: 'Four experiences, four ways to discover something new.',
    back: '← Back to games & apps',
    features: 'What you will find',
    gallery: 'Take a look inside',
    store: 'Coming soon to Play Store',
    storeNote: 'The official link will be added when available.',
    privacy: 'Privacy policy',
    privacyPending:
      'The privacy policy for this app has not been published yet. This is a placeholder, not a valid privacy policy.',
    foot: 'Little worlds. Big discoveries.',
    notFound: 'Page not found',
    tagPuzzle: 'Puzzle',
    tagLevels: '50 levels',
    tagCollection: 'Collections',
    tagChoices: 'Choices',
    tagReading: 'Reading',
    tagMystery: 'Mystery',
    tagTravel: 'Travel',
  },
  es: {
    home: 'Inicio',
    games: 'Juegos y Apps',
    headline1: 'Pequeños mundos.',
    headline2: 'Grandes descubrimientos.',
    intro:
      'Somos un estudio independiente que crea juegos e historias interactivas para explorar, imaginar y divertirse. Experiencias hechas con cariño, para disfrutar a tu ritmo.',
    care: 'Hechos<br>con cariño',
    pace: 'Juega<br>a tu ritmo',
    end: 'Con principio,<br>medio y fin',
    creations: 'Nuestras creaciones',
    all: 'Conoce todos los juegos y apps →',
    gamesLead: 'Cuatro experiencias, cuatro formas de descubrir algo nuevo.',
    back: '← Volver a juegos y apps',
    features: 'Qué encontrarás',
    gallery: 'Una mirada al interior',
    store: 'Próximamente en Play Store',
    storeNote: 'El enlace oficial se añadirá cuando esté disponible.',
    privacy: 'Política de privacidad',
    privacyPending:
      'La política de privacidad de esta aplicación todavía no está publicada. Esta página es un marcador de posición, no una política válida.',
    foot: 'Pequeños mundos. Grandes descubrimientos.',
    notFound: 'Página no encontrada',
    tagPuzzle: 'Puzle',
    tagLevels: '50 niveles',
    tagCollection: 'Colecciones',
    tagChoices: 'Decisiones',
    tagReading: 'Lectura',
    tagMystery: 'Investigación',
    tagTravel: 'Viajes',
  },
};
const games = [
  {
    id: 'pinguliso',
    name: 'PinguLiso',
    tags: ['tagPuzzle', 'tagLevels'],
    cover: 'pinguliso',
    shots: [11, 16, 9, 13],
    short: {
      pt: 'Deslize, pense e ajude o pinguim a chegar ao seu banho quentinho!',
      en: 'Slide, think, and help the penguin reach a lovely warm bath!',
      es: '¡Desliza, piensa y ayuda al pingüino a llegar a su baño calentito!',
    },
    desc: {
      pt: 'Um puzzle de gelo cheio de pequenos desafios. Encontre o lugar certo para parar, empurre blocos e leve o pinguim até o ofurô. Depois, visite seu chalé aconchegante.',
      en: 'A cozy ice puzzle full of clever challenges. Find the right place to stop, push blocks and help the penguin reach the hot tub. Then visit the cozy cabin.',
      es: 'Un puzle de hielo lleno de pequeños desafíos. Encuentra dónde detenerte, empuja bloques y ayuda al pingüino a llegar al baño caliente.',
    },
    features: {
      pt: [
        'Desafios de lógica no gelo',
        '50 fases organizadas em capítulos',
        'Um chalé para decorar e visitar',
      ],
      en: ['Ice-sliding logic puzzles', '50 levels across chapters', 'A cozy cabin to visit'],
      es: [
        'Desafíos de lógica sobre hielo',
        '50 niveles en capítulos',
        'Un refugio acogedor para visitar',
      ],
    },
  },
  {
    id: 'deslizai',
    name: 'Deslizaí!',
    tags: ['tagPuzzle', 'tagCollection'],
    cover: 'deslizai',
    shots: [0, 4, 1, 2],
    short: {
      pt: 'Organize as peças, revele imagens incríveis e complete sua coleção!',
      en: 'Slide the tiles, reveal beautiful pictures, and grow your collection!',
      es: '¡Ordena las piezas, descubre imágenes y completa tu colección!',
    },
    desc: {
      pt: 'Um clássico quebra-cabeça de deslizar, com imagens para descobrir e diferentes tamanhos de tabuleiro.',
      en: 'A classic sliding puzzle with pictures to discover and different board sizes.',
      es: 'Un clásico rompecabezas deslizante con imágenes para descubrir y distintos tamaños de tablero.',
    },
    features: {
      pt: [
        'Quebra-cabeças com imagens',
        'Diferentes tamanhos de tabuleiro',
        'Coleções para descobrir',
      ],
      en: ['Picture puzzles', 'Different board sizes', 'Collections to discover'],
      es: [
        'Rompecabezas con imágenes',
        'Distintos tamaños de tablero',
        'Colecciones por descubrir',
      ],
    },
  },
  {
    id: 'era-outra-vez',
    name: 'Era Outra Vez',
    tags: ['tagReading', 'tagChoices'],
    cover: 'era-outra-vez',
    shots: [5, 6, 7, 8],
    short: {
      pt: 'Histórias interativas em que suas escolhas mudam o rumo da aventura.',
      en: 'Interactive stories where your choices shape the adventure.',
      es: 'Historias interactivas donde tus decisiones cambian la aventura.',
    },
    desc: {
      pt: 'Histórias infantis delicadas e ilustradas, com caminhos diferentes e finais para descobrir em família.',
      en: 'Gentle illustrated children’s stories with branching paths and endings to discover together.',
      es: 'Historias infantiles ilustradas con distintos caminos y finales para descubrir en familia.',
    },
    features: {
      pt: [
        'Leitura infantil interativa',
        'Escolhas que mudam a narrativa',
        'Ilustrações e diferentes finais',
      ],
      en: [
        'Interactive stories for children',
        'Choices that change the story',
        'Illustrations and multiple endings',
      ],
      es: [
        'Lectura infantil interactiva',
        'Decisiones que cambian la historia',
        'Ilustraciones y diferentes finales',
      ],
    },
  },
  {
    id: 'misterio-hacks',
    name: 'Mistério Hacks',
    tags: ['tagMystery', 'tagTravel'],
    cover: 'misterio-hacks',
    shots: [14, 15, 17, 18],
    short: {
      pt: 'Investigue casos pelo mundo, analise pistas e descubra a verdade!',
      en: 'Investigate cases around the world, follow clues, and uncover the truth!',
      es: '¡Investiga casos por el mundo, sigue pistas y descubre la verdad!',
    },
    desc: {
      pt: 'Viaje por diferentes cidades, siga pistas e use a dedução para solucionar mistérios.',
      en: 'Travel to different cities, follow clues and use deduction to solve mysteries.',
      es: 'Viaja por distintas ciudades, sigue pistas y usa la deducción para resolver misterios.',
    },
    features: {
      pt: ['Casos de investigação', 'Pistas e dedução', 'Viagens e descobertas'],
      en: ['Investigation cases', 'Clues and deduction', 'Travel and discovery'],
      es: ['Casos de investigación', 'Pistas y deducción', 'Viajes y descubrimientos'],
    },
  },
];
let lang = localStorage.getItem('studh-lang') || 'pt';
if (!translations[lang]) lang = 'pt';
const t = (k) => translations[lang][k];
const tr = (o) => o[lang];
const asset = (i) => `assets/shot-${String(i).padStart(2, '0')}.webp`;
function card(g) {
  return /* HTML */ `
    <a class="game-card" href="${routeUrl(`/jogos/${g.id}`)}" aria-label="${g.name}">
      <img class="cover" src="assets/${g.cover}-cover.webp" alt="Ilustração de ${g.name}" />
      <div class="content">
        <h3>${g.name}</h3>
        <p>${tr(g.short)}</p>
        <div class="card-bottom">
          <div class="tags">
            ${g.tags
              .map(
                (k) => /* HTML */ `
                  <span class="tag">${t(k)}</span>
                `,
              )
              .join('')}
          </div>
          <span class="go" aria-hidden="true">→</span>
        </div>
      </div>
    </a>
  `;
}
function home() {
  return /* HTML */ `
    <section class="hero">
      <div>
        <h1>
          ${t('headline1')}
          <br />
          <span>${t('headline2')}</span>
        </h1>
        <p>${t('intro')}</p>
        <div class="values">
          <div class="value">
            <b>♡</b>
            <span>${t('care')}</span>
          </div>
          <div class="value">
            <b>✦</b>
            <span>${t('pace')}</span>
          </div>
          <div class="value">
            <b>✧</b>
            <span>${t('end')}</span>
          </div>
        </div>
      </div>
      <img
        class="hero-art"
        src="assets/hero-art.webp"
        alt="Um panda e um pinguim em um mundo de histórias e aventuras"
      />
    </section>
    <div class="wave"></div>
    <section class="creations">
      <div class="inner">
        <h2 class="section-title">
          <span class="glyph">✣</span>
          ${t('creations')}
        </h2>
        <div class="grid">${games.map(card).join('')}</div>
        <a class="cta" href="${routeUrl(`/jogos`)}">${t('all')}</a>
      </div>
    </section>
    ${renderEssence()}
  `;
}
function render() {
  const parts = routeParts();
  let html;
  if (parts.length === 0) html = home();
  else if (parts[0] === 'jogos' && parts.length === 1) html = renderCatalog();
  else if (parts[0] === 'jogos') {
    const g = games.find((g) => g.id === parts[1]);
    html = g
      ? parts[2] === 'privacidade'
        ? renderGamePrivacy(g)
        : parts[2] === 'termos'
          ? renderGameTerms(g)
          : renderGameDetail(g)
      : `<section class="page"><h1>${t('notFound')}</h1></section>`;
  } else html = `<section class="page"><h1>${t('notFound')}</h1></section>`;
  closeGameGallery();
  document.getElementById('app').innerHTML = html;
  bindGameDetail();
  bindCatalog();
  document.getElementById('navHome').textContent = t('home');
  document.getElementById('navGames').textContent = t('games');
  document.getElementById('navHome').classList.toggle('active', parts.length === 0);
  document.getElementById('navGames').classList.toggle('active', parts.length > 0);
  document.getElementById('footText').textContent = t('foot');
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.getElementById('language').value = lang;
  const currentGame = games.find((g) => g.id === parts[1]);
  const legalTitle =
    parts[2] === 'privacidade'
      ? t('privacy')
      : parts[2] === 'termos'
        ? termsLabels[lang].title
        : '';
  document.title =
    parts.length === 0
      ? 'StuDH.io'
      : `${currentGame ? currentGame.name + (legalTitle ? ' · ' + legalTitle : '') : parts.length ? t('games') : t('headline1')} - StuDH.io`;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (a.classList.contains('active')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
document.getElementById('language').addEventListener('change', (e) => {
  lang = e.target.value;
  localStorage.setItem('studh-lang', lang);
  render();
});
document.getElementById('year').textContent = new Date().getFullYear();
if (localFileNavigation) {
  document.querySelectorAll('a[href="./"]').forEach((link) => {
    link.href = routeUrl('/');
  });
  document.getElementById('navGames').href = routeUrl('/jogos');
}
initializeRouting(render);
