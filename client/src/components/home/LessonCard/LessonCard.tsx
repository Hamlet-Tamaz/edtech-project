import React from 'react'
import { Link } from 'react-router-dom'
import type { Lesson } from '../../../types'
import './LessonCard.css'

interface LessonCardProps {
  lesson: Lesson
  status: 'not_started' | 'in_progress' | 'completed'
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, status }) => {
  const renderStatusIcon = () => {
    if (status === 'completed') {
      return (
        <span className="lesson-status-icon completed">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <circle cx="10" cy="10" r="10"/>
            <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      )
    } else if (status === 'in_progress') {
      return (
        <span className="lesson-status-icon in-progress">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="9" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
            <circle
              cx="10"
              cy="10"
              r="9"
              fill="none"
              stroke="var(--brand-color)"
              strokeWidth="2"
              strokeDasharray="56.5"
              strokeDashoffset="28.25"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )
    } else {
      return (
        <span className="lesson-status-icon not-started">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="9" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
          </svg>
        </span>
      )
    }
  }

  return (
    <Link to={`/lessons/${lesson.id}`} className="lesson-card">
      <div className="lesson-card-content">
        <span className="lesson-card-icon">☰</span>
        <span className="lesson-card-title">{lesson.title} 😎</span>
      </div>
      {renderStatusIcon()}
    </Link>
  )
}

export default LessonCard
