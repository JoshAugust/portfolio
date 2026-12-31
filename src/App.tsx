import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

const ProspectorPage = lazy(() => import('./pages/Prospector'));
const PokerPage = lazy(() => import('./pages/Poker'));
const PokerAdminPage = lazy(() => import('./pages/PokerAdmin'));
const FormFlowPage = lazy(() => import('./features/formflow'));

const PageFallback = ({ label }: { label: string }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    height: '100vh', background: '#0a0a0f', color: '#e8e8f0',
    fontFamily: 'monospace', fontSize: '14px'
  }}>
    {label}
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route
          path="/prospector"
          element={
            <Suspense fallback={<PageFallback label="Loading Prospector…" />}>
              <ProspectorPage />
            </Suspense>
          }
        />
        <Route
          path="/poker"
          element={
            <Suspense fallback={<PageFallback label="Loading Poker…" />}>
              <PokerPage />
            </Suspense>
          }
        />
        <Route
          path="/poker/admin"
          element={
            <Suspense fallback={<PageFallback label="Loading Admin…" />}>
              <PokerAdminPage />
            </Suspense>
          }
        />
        <Route
          path="/formflow"
          element={
            <Suspense fallback={<PageFallback label="Loading FormFlow…" />}>
              <FormFlowPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
