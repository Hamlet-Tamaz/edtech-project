import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

interface HeaderProps {
  onMenuClick: () => void
  showBackButton?: boolean
  pagination?: string
  sidebarOpen?: boolean
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  showBackButton = false,
  pagination,
  sidebarOpen = false
}) => {
  const isDesktop = window.innerWidth >= 960
  const [showPagination, setShowPagination] = useState(false)

  useEffect(() => {
    // Only add scroll listener if pagination exists (i.e., on lesson pages)
    if (!pagination) return

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop
      // Show pagination when scrolled down, hide when at top
      setShowPagination(scrollY > 0)
    }

    // Check initial scroll position
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pagination])

  return (
    <header
      className="header"
      style={{
        left: isDesktop && sidebarOpen ? '28rem' : '0',
        transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      <button
        className="header-menu-btn"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className="header-nav">
        {showBackButton && (
          <Link to="/" className="header-back">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0L0 6l6 6V0z"/>
            </svg>
            <span>Home</span>
          </Link>
        )}

        {pagination && (
          <span className={`header-pagination ${showPagination ? 'visible' : 'hidden'}`}>
            {pagination}
          </span>
        )}
      </div>
    </header>
  )
}

export default Header
