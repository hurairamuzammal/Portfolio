import { lazy, Suspense } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { ThemeProvider } from './context/ThemeContext';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { LogoIntroSplash } from './components/LogoIntroSplash';
import Home from './pages/Home';

const Gallery = lazy(() => import('./pages/Gallery'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-muted)]">
      Loading Exhibit...
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:slug" element={<ProjectDetail />} />
            <Route path="/projects" element={<Navigate to="/gallery" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScrollProvider>
          <LogoIntroSplash />
          <CustomCursor />
          <Navbar />
          <AnimatedRoutes />
        </SmoothScrollProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
