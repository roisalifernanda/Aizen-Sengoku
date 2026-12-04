import { lazy, Suspense, useState, useCallback } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Layout & Global Components
import Navbar from './components/layout/Navbar'
import BottomNav from './components/layout/BottomNav'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'
import PageLoader from './components/feedback/PageLoader'
import BackToTop from './components/shared/BackToTop'
import Toast from './components/ui/Toast'
import Spinner from './components/ui/Spinner'
import PageWrapper from './components/layout/PageWrapper'

// Code splitting per page via React.lazy
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Suspense Fallback Loader
function PageFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="bg-white border-2 border-[#111111] p-4 rounded-2xl shadow-[3px_3px_0_#111111] flex items-center gap-3">
        <Spinner size="md" />
        <span className="text-xs sm:text-sm font-bold text-[#111111]">
          Memuat halaman...
        </span>
      </div>
    </div>
  )
}

function AnimatedRoutes({ onNotify }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <Home onNotify={onNotify} />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <About />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/projects"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <Projects />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <ProjectDetail />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <Contact onNotify={onNotify} />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <Suspense fallback={<PageFallback />}>
                <NotFound />
              </Suspense>
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  // Global Toast notification state
  const [toast, setToast] = useState({
    isOpen: false,
    message: '',
    type: 'success',
  })

  const notify = useCallback((message, type = 'success') => {
    setToast({
      isOpen: true,
      message,
      type,
    })
  }, [])

  const closeToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isOpen: false }))
  }, [])

  return (
    <BrowserRouter>
      {/* 1. First Visit Page Loader */}
      <PageLoader />

      {/* 2. Top Scroll Progress Line */}
      <ScrollProgress />

      {/* 3. Main App Container */}
      <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        {/* Top Navbar (Desktop) */}
        <Navbar onNotify={notify} />

        {/* Dynamic Route Content */}
        <div className="flex-1">
          <AnimatedRoutes onNotify={notify} />
        </div>

        {/* Global Footer */}
        <Footer />

        {/* Mobile Bottom Navigation Capsule */}
        <BottomNav onNotify={notify} />

        {/* Back to Top Floating Button */}
        <BackToTop />

        {/* Global Toast Notifications */}
        <Toast
          isOpen={toast.isOpen}
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      </div>
    </BrowserRouter>
  )
}
