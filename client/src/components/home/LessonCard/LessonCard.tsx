import React from 'react'
import { Link } from 'react-router-dom'
import type { Lesson } from '../../../types'
import './LessonCard.css'

interface LessonCardProps {
  lesson: Lesson
  isCompleted?: boolean
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, isCompleted = false }) => {
  return (
    <Link to={`/lessons/${lesson.id}`} className="lesson-card">
      <div className="lesson-card-content">
        <span className="lesson-card-icon">☰</span>
        <span className="lesson-card-title">{lesson.title} 😎</span>
      </div>
      {isCompleted && (
        <span className="lesson-card-check">✓</span>
      )}
    </Link>
  )
}

export default LessonCard
