import React from 'react'
import { getInitials } from '../../../utils/initials'
import './AuthorInfo.css'

interface AuthorInfoProps {
  className?: string
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ className = '' }) => {
  // TODO: Replace hardcoded author with user data from login flow
  // TODO: Fetch author info from /api/user or similar endpoint
  // TODO: Implement authentication and user session management
  const authorName = 'Rachel Donovan'
  const initials = getInitials(authorName)

  return (
    <div className={`author-info ${className}`}>
      <div className="author-avatar">
        {initials}
      </div>
      <div className="author-name">
        {authorName}
      </div>
    </div>
  )
}

export default AuthorInfo
