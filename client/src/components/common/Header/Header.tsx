import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

interface HeaderProps {
  onMenuClick: () => void
  showBackButton?: boolean
  pagination?: string
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  showBackButton = false,
  pagination
}) => {
  return (
    <header className="header">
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
          <span className="header-pagination">{pagination}</span>
        )}
      </div>
    </header>
  )
}

export default Header
