import React from 'react'
import AuthorInfo from '../../common/AuthorInfo'
import type { Lesson } from '../../../types'
import './LessonHeader.css'

interface LessonHeaderProps {
  lesson: Lesson
  totalLessons: number
}

const LessonHeader: React.FC<LessonHeaderProps> = ({ lesson, totalLessons }) => {
  return (
    <div className="lesson-header">
      <div className="lesson-header-pagination">
        Lesson {lesson.order} of {totalLessons}
      </div>
      <h1 className="lesson-header-title">
        {lesson.title}
        <span role="img" aria-label="cool">😎</span>
      </h1>
      <AuthorInfo />
    </div>
  )
}

export default LessonHeader
