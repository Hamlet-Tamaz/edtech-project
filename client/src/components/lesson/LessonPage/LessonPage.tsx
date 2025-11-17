import React from 'react'
import LessonHeader from '../LessonHeader'
import LessonContent from '../LessonContent'
import type { Lesson, KnowledgeCheckBlock } from '../../../types'
import './LessonPage.css'

interface LessonPageProps {
  lesson: Lesson
  totalLessons: number
  blocks: KnowledgeCheckBlock[]
}

const LessonPage: React.FC<LessonPageProps> = ({ lesson, totalLessons, blocks }) => {
  return (
    <div className="lesson-page">
      <LessonHeader lesson={lesson} totalLessons={totalLessons} />
      <LessonContent lesson={lesson} blocks={blocks} />
    </div>
  )
}

export default LessonPage
