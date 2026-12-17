import { useCallback, useEffect, useState } from 'react';
import { RouterContext, resolveRoute } from './routerContext.js';

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const navigate = useCallback((to) => {
    const nextRoute = resolveRoute(to);
    const targetPath = nextRoute.path;

    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    setRoute(nextRoute);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.title = route.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', route.description);
    }
  }, [route]);

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
