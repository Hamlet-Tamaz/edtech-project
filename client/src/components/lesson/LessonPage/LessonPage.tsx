import React from 'react'
import LessonHeader from '../LessonHeader'
import LessonContent from '../LessonContent'
import type { Lesson, LessonBlock, BlockState } from '../../../types'
import './LessonPage.css'

interface LessonPageProps {
  lesson: Lesson
  totalLessons: number
  blocks: LessonBlock[]
  blockStates: Record<string, BlockState>
  onProgressChange: () => void
}

const LessonPage: React.FC<LessonPageProps> = ({ lesson, totalLessons, blocks, blockStates, onProgressChange }) => {
  return (
    <div className="lesson-page">
      <LessonHeader lesson={lesson} totalLessons={totalLessons} />
      <LessonContent blocks={blocks} blockStates={blockStates} onProgressChange={onProgressChange} />
    </div>
  )
}

export default LessonPage
