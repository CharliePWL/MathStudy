export type AppRoute = '/' | '/math' | '/web';

function normalizeBase(rawBase: string): string {
  if (!rawBase || rawBase === '/') return '/';
  const withLead = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
  return withLead.endsWith('/') ? withLead.slice(0, -1) : withLead;
}

const APP_BASE = normalizeBase(import.meta.env.BASE_URL ?? '/');

export function resolveInitialPath(): AppRoute {
  try {
    const params = new URLSearchParams(window.location.search);
    const redirected = params.get('p');
    if (redirected) {
      const cleanRedirect = redirected.startsWith('/') ? redirected : `/${redirected}`;
      const fullTarget = (APP_BASE === '/' ? '' : APP_BASE) + cleanRedirect;
      window.history.replaceState(null, '', fullTarget || '/');
    }
  } catch {
    // Ignore URL parsing issues
  }
  return parseRouteFromPathname(window.location.pathname);
}

export function parseRouteFromPathname(pathname: string): AppRoute {
  let rel = pathname;
  if (APP_BASE !== '/' && rel.startsWith(APP_BASE)) {
    rel = rel.slice(APP_BASE.length) || '/';
  }
  const clean = rel.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/math' || clean.startsWith('/math/')) return '/math';
  if (clean === '/web' || clean.startsWith('/web/')) return '/web';
  return '/';
}

export function buildHref(route: AppRoute): string {
  const prefix = APP_BASE === '/' ? '' : APP_BASE;
  if (route === '/') return prefix ? `${prefix}/` : '/';
  return `${prefix}${route}`;
}
