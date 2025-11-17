import React from 'react'
import { getInitials } from '../../../utils/initials'
import './AuthorInfo.css'

interface AuthorInfoProps {
  className?: string
}

const AuthorInfo: React.FC<AuthorInfoProps> = ({ className = '' }) => {
  // NOTE: This represents the course CREATOR/AUTHOR, not the logged-in user
  // TODO: Fetch course author info from course/lesson data via API
  // Currently hardcoded for demo purposes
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
