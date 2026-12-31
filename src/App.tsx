import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { RotateCw } from 'lucide-react';
import { Analytics } from './components/Analytics/Analytics';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { Loader } from './components/Loader/Loader';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { I18nProvider, useI18n } from './i18n/I18nProvider';
import { ThemeProvider } from './theme/ThemeProvider';
import { prefersReducedMotion } from './utils/scroll';
import './App.css';

// Route-level code splitting keeps the first load light on mobile devices.
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Portfolio = lazy(() => import('./pages/Portfolio/Portfolio'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails/ProjectDetails'));
const Services = lazy(() => import('./pages/Services/Services'));
const Process = lazy(() => import('./pages/Process/Process'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const Blog = lazy(() => import('./pages/Blog/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost/BlogPost'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

const PAGE_TRANSITION_TIMING: [number, number, number, number] = [0.22, 1, 0.36, 1];

function RouteFallback() {
  const { t } = useI18n();
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <span className="route-loader__spinner" aria-hidden="true" />
      <span className="sr-only">{t.common.loading}…</span>
    </div>
  );
}

function RouteError() {
  const { t } = useI18n();
  return (
    <div className="route-error" role="alert">
      <p className="eyebrow">{t.common.errorTitle}</p>
      <h1>{t.common.errorTitle}</h1>
      <p>{t.common.errorText}</p>
      <button type="button" className="btn btn--primary btn--md" onClick={() => window.location.reload()}>
        <span className="btn__label">{t.common.reload}</span>
        <span className="btn__icon" aria-hidden="true">
          <RotateCw size={16} strokeWidth={2} />
        </span>
      </button>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main-content"
        key={location.pathname}
        className="site-main"
        tabIndex={-1}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: PAGE_TRANSITION_TIMING }}
      >
        <ErrorBoundary fallback={<RouteError />}>
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/portfolio/gymnasium-10" element={<ProjectDetails slug="gymnasium-10" />} />
              <Route path="/portfolio/shafran" element={<ProjectDetails slug="shafran" />} />
              <Route path="/portfolio/irbis" element={<ProjectDetails slug="irbis" />} />
              <Route path="/services" element={<Services />} />
              <Route path="/process" element={<Process />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </motion.main>
    </AnimatePresence>
  );
}

function AppShell() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // The intro is short and respects users who prefer reduced motion.
    const timer = window.setTimeout(() => setLoading(false), prefersReducedMotion() ? 180 : 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.common.skipToContent}
      </a>
      <Loader visible={loading} />
      <Header />
      <AnimatedRoutes />
      <Footer />
      <ScrollToTop />
      <Analytics />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <AppShell />
        </MotionConfig>
      </ThemeProvider>
    </I18nProvider>
  );
}
