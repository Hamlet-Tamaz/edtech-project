import React from 'react'
import HeroBanner from '../HeroBanner'
import LessonCard from '../LessonCard'
import type { Lesson } from '../../../types'
import './HomePage.css'

interface HomePageProps {
  lessons: Lesson[]
  lessonStatuses: Record<string, 'not_started' | 'in_progress' | 'completed'>
}

const HomePage: React.FC<HomePageProps> = ({ lessons, lessonStatuses }) => {
  const firstLessonId = lessons.length > 0 ? lessons[0].id : undefined

  return (
    <div className="home-page">
      <HeroBanner firstLessonId={firstLessonId} />

      <div className="home-content">
        <div className="home-welcome">
          <p>Hello! Welcome to this mini <a href="https://rise.com" target="_blank" rel="noopener noreferrer">Rise</a> course.</p>
          <p>Below is a sample lesson containing the knowledge check block.</p>
          <p>We hope you enjoy working on this, and please reach out with any questions you may have — we're here to help and love collaboration!</p>
        </div>

        <div className="home-lessons">
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              status={lessonStatuses[lesson.id] || 'not_started'}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage
