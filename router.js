// O arquivo compartilhado identifica a raiz também em sites publicados em uma subpasta.
const siteRoot = new URL('.', document.currentScript.src);
const localFileNavigation = location.protocol === 'file:';
let siteBase = document.querySelector('base');
if (!siteBase) {
  siteBase = document.createElement('base');
  document.head.prepend(siteBase);
}
siteBase.href = siteRoot.href;

function routeUrl(route = '/') {
  const path = route.replace(/^\/+|\/+$/g, '');
  return new URL(`${path ? path + '/' : ''}${localFileNavigation ? 'index.html' : ''}`, siteRoot)
    .href;
}

function routeParts() {
  const path = location.pathname.startsWith(siteRoot.pathname)
    ? location.pathname.slice(siteRoot.pathname.length)
    : location.pathname;
  try {
    return path
      .replace(/(?:^|\/)index\.html$/, '')
      .split('/')
      .filter(Boolean)
      .map(decodeURIComponent);
  } catch {
    return ['not-found'];
  }
}

function initializeRouting(renderPage) {
  const migrateLegacyLink = () => {
    if (!location.hash.startsWith('#/')) return false;
    const destination = routeUrl(location.hash.slice(1));
    if (localFileNavigation) {
      location.replace(destination);
      return true;
    }
    history.replaceState(null, '', destination);
    return false;
  };

  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const destination = new URL(link.href);
    if (
      destination.origin !== siteRoot.origin ||
      !destination.pathname.startsWith(siteRoot.pathname)
    )
      return;
    // Âncoras de seção e protocolos externos preservam o comportamento nativo.
    if (destination.protocol !== siteRoot.protocol || destination.hash || localFileNavigation)
      return;
    const path = destination.pathname.slice(siteRoot.pathname.length).replace(/\/+$/, '');
    if (
      path &&
      path !== 'index.html' &&
      !/^jogos(?:\/[^/]+(?:\/(?:privacidade|termos))?)?$/.test(path)
    )
      return;
    event.preventDefault();
    if (destination.href !== location.href) history.pushState(null, '', destination);
    renderPage();
  });

  window.addEventListener('popstate', renderPage);
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#/') && !migrateLegacyLink()) renderPage();
  });
  if (!migrateLegacyLink()) renderPage();
}
