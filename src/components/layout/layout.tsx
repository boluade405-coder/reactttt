import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import menuHeroBg from '../../assets/menu-hero-bg.jpg'

interface Props {
  children: React.ReactNode
}

export default function Layout({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nrs-dark-mode') === 'true'
    } catch {
      return false
    }
  })
  const location = useLocation()
  const isFullscreenRoute = location.pathname === '/fullscreen-map'
  const isWelcomeRoute = location.pathname === '/'
  const isMenuRoute = location.pathname === '/menu'
  const isBareRoute = isFullscreenRoute || isWelcomeRoute

  // Apply / remove dark class on <html>
  useEffect(() => {
    const html = document.documentElement
    if (darkMode) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
    try {
      localStorage.setItem('nrs-dark-mode', String(darkMode))
    } catch {}
  }, [darkMode])

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  const toggleDark = () => setDarkMode(d => !d)
  const sidebarRef = React.useRef<HTMLDivElement>(null)

  const openSidebar = () => setSidebarOpen(true)
  const closeSidebar = () => setSidebarOpen(false)
  const sidebarToggleRef = React.useRef<HTMLButtonElement>(null)

  return (
    <>
      {!isBareRoute && (
        <Navbar
          sidebarOpen={sidebarOpen}
          onSidebarToggle={() => setSidebarOpen(o => !o)}
          onSidebarHoverOpen={openSidebar}
          onSidebarHoverClose={closeSidebar}
          sidebarRef={sidebarRef}
          sidebarToggleRef={sidebarToggleRef}
          darkMode={darkMode}
          onDarkToggle={toggleDark}
          isMenuRoute={isMenuRoute}
        />
      )}
      {!isBareRoute && (
        <Sidebar
          open={sidebarOpen}
          onClose={closeSidebar}
          darkMode={darkMode}
          sidebarRef={sidebarRef}
          sidebarToggleRef={sidebarToggleRef}
          onSidebarHoverOpen={openSidebar}
          onSidebarHoverClose={closeSidebar}
          isMenuRoute={isMenuRoute}
        />
      )}
      <div
        className={`relative min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0f172a]' : 'bg-[#eef0f4]'}`}
        style={{
          backgroundImage: `url(${menuHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          filter: 'brightness(1.04) contrast(1.03)',
        }}
      >
        <div className="absolute inset-0 bg-white/20 -z-10" />
        <main className={isBareRoute ? 'pt-0' : 'pt-14'}>
          <div className={`${isBareRoute ? 'mx-auto max-w-full px-0 py-0' : isMenuRoute ? 'mx-auto max-w-full px-0 py-0' : 'max-w-[1440px] mx-auto px-4 sm:px-6 py-6'} ${isMenuRoute ? '' : 'page-fade-in'}`}>
            {children}
          </div>
        </main>
      </div>
    </>
  )
}

