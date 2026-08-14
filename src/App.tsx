import React, { Suspense, lazy } from 'react'
import './App.css'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/layout/layout'
import ErrorBoundary from './components/ErrorBoundary'
import TaxpayersLoader from './components/ui/TaxpayersLoader'
import { useLenis } from './hooks/useLenis'

const MenuPage = lazy(() => import('./pages/MenuPage'))
const RevenueAnalyticsPage = lazy(() => import('./pages/RevenueAnalyticsPage'))
const TaxpayersPage = lazy(() => import('./pages/TaxPayersPage'))
const RevenuePerformancePage = lazy(() => import('./pages/RevenuePerformancePage'))
const UserFeedbackPage = lazy(() => import('./pages/UserFeedbackPage'))
const TaxOfficePage = lazy(() => import('./pages/TaxOfficePage'))
const TaxTypeDetailPage = lazy(() => import('./pages/TaxTypeDetailPage'))
const HomePage = lazy(() => import('./pages/HomePage'))
const WelcomePage = lazy(() => import('./pages/WelcomePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const KPIDashboardPage = lazy(() => import('./pages/KPIDashboardPage'))
const FullscreenMapPage = lazy(() => import('./pages/FullscreenMapPage'))
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'))
const TaxDefaultPage = lazy(() => import('./pages/TaxDefaultPage'))

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#8B1A1A] border-t-transparent" />
        <p className="text-xs font-medium text-gray-400">Loading page...</p>
      </div>
    </div>
  )
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-[60vh]"
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  useLenis()

  return (
    <Layout>
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/dashboard" element={<PageTransition><KPIDashboardPage /></PageTransition>} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/revenue-analytics" element={<PageTransition><RevenueAnalyticsPage /></PageTransition>} />
            <Route
              path="/taxpayers"
              element={
                <Suspense fallback={<TaxpayersLoader />}>
                  <PageTransition><TaxpayersPage /></PageTransition>
                </Suspense>
              }
            />
            <Route path="/revenue-performance" element={<PageTransition><RevenuePerformancePage /></PageTransition>} />
            <Route path="/fullscreen-map" element={<PageTransition><FullscreenMapPage /></PageTransition>} />
            <Route path="/feedback" element={<PageTransition><UserFeedbackPage /></PageTransition>} />
            <Route path="/notifications" element={<PageTransition><NotificationsPage /></PageTransition>} />
            <Route path="/tax-default" element={<PageTransition><TaxDefaultPage /></PageTransition>} />
            <Route path="/office/:id" element={<PageTransition><TaxOfficePage /></PageTransition>} />
            <Route path="/tax-type" element={<Navigate to="/tax-type/CIT" replace />} />
            <Route path="/tax-type/:taxType" element={<PageTransition><TaxTypeDetailPage /></PageTransition>} />
            <Route path="/kpi-dashboard" element={<PageTransition><KPIDashboardPage /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
          </Routes>
        </AnimatePresence>
        </Suspense>
      </ErrorBoundary>
    </Layout>
  )
}
