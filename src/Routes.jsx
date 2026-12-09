import { BrowserRouter, Route, Routes as RouterRoutes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Home from './Pages/Home';

const GojoDomain = lazy(() => import('./components/GojoDomain/GojoDomain'));

export function Routes() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={null}>
        <RouterRoutes>
          <Route path="/" element={<Home />} />
          <Route path="/gojo" element={<GojoDomain />} />
        </RouterRoutes>
      </Suspense>
    </BrowserRouter>
  );
}
