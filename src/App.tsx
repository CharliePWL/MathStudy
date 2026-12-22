import React, { useCallback, useEffect, useState } from 'react';
import { Code2, GraduationCap, Home, Sigma } from 'lucide-react';
import { SubjectHomePage } from './components/SubjectHomePage';
import { MathWorkspace } from './components/MathWorkspace';
import { WebWorkspace } from './web/components/WebWorkspace';
import {
  AppRoute,
  buildHref,
  parseRouteFromPathname,
  resolveInitialPath,
} from './utils/appRouter';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': "Charlie's Study Hub • Math & Web Development",
  '/math': "Charlie's Math Site • MSE1 Study Guide",
  '/web': "Charlie's Web Dev Guide • WEB1 Study Guide",
};

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveInitialPath());

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      if (nextRoute !== route) {
        try {
          window.history.pushState(null, '', buildHref(nextRoute));
        } catch {
          // Ignore pushState restrictions
        }
        setRoute(nextRoute);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route]
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: AppRoute) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Global Subject Switcher Bar */}
      <nav
        aria-label="Course Switcher"
        className="sticky top-0 z-40 h-12 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden"
      >
        <div className="flex h-full items-center justify-between px-4 sm:px-6">
          <a
            href={buildHref('/')}
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 hover:text-indigo-700 transition"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="hidden xs:inline sm:inline">Charlie&apos;s Study Hub</span>
          </a>

          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1 gap-1">
            <a
              href={buildHref('/')}
              onClick={(e) => handleLinkClick(e, '/')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                route === '/'
                  ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </a>

            <a
              href={buildHref('/math')}
              onClick={(e) => handleLinkClick(e, '/math')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                route === '/math'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-indigo-700'
              }`}
            >
              <Sigma className="h-3.5 w-3.5" />
              <span>Math</span>
            </a>

            <a
              href={buildHref('/web')}
              onClick={(e) => handleLinkClick(e, '/web')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                route === '/web'
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-sky-700'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Web</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Active Subject Route */}
      {route === '/' && <SubjectHomePage onNavigate={navigate} />}
      {route === '/math' && <MathWorkspace />}
      {route === '/web' && <WebWorkspace />}
    </div>
  );
}

export default App;
