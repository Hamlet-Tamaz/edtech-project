import React from 'react'
import HeroBanner from '../HeroBanner'
import LessonCard from '../LessonCard'
import type { Lesson } from '../../../types'
import './HomePage.css'

interface HomePageProps {
  lessons: Lesson[]
  lessonStatuses: Record<string, 'not_started' | 'in_progress' | 'completed'>
}

interface GroupedLessons {
  section: string
  sectionOrder: number
  lessons: Lesson[]
}

const HomePage: React.FC<HomePageProps> = ({ lessons, lessonStatuses }) => {
  const firstLessonId = lessons.length > 0 ? lessons[0].id : undefined

  // Group lessons by section
  const groupLessonsBySection = (): GroupedLessons[] => {
    const grouped: Record<string, GroupedLessons> = {}
    const ungrouped: Lesson[] = []

    lessons.forEach((lesson) => {
      if (lesson.section) {
        if (!grouped[lesson.section]) {
          grouped[lesson.section] = {
            section: lesson.section,
            sectionOrder: lesson.sectionOrder || 0,
            lessons: [],
          }
        }
        grouped[lesson.section].lessons.push(lesson)
      } else {
        ungrouped.push(lesson)
      }
    })

    // Sort sections by sectionOrder, then by section name
    const sections = Object.values(grouped).sort((a, b) => {
      if (a.sectionOrder !== b.sectionOrder) {
        return (a.sectionOrder || 0) - (b.sectionOrder || 0)
      }
      return a.section.localeCompare(b.section)
    })

    // Add ungrouped lessons as a separate section if any
    if (ungrouped.length > 0) {
      sections.push({
        section: '',
        sectionOrder: 999,
        lessons: ungrouped,
      })
    }

    return sections
  }

  const groupedLessons = groupLessonsBySection()

  return (
    <div className="home-page">
      <HeroBanner firstLessonId={firstLessonId} />

      <div className="home-content">
        <div className="home-welcome">
          <p>Hello! Welcome to this mini <a href="https://rise.com" target="_blank" rel="noopener noreferrer">Rise</a> course.</p>
          <p>Below is a sample lessons containing the knowledge check block, and also my additions.</p>
          <p>We hope you enjoy working on this, and please reach out with any questions you may have — we're here to help and love collaboration!</p>
        </div>

        <div className="home-lessons">
          {groupedLessons.map((group) => (
            <div key={group.section || 'ungrouped'} className="home-section">
              {group.section && (
                <h2 className="home-section-title">{group.section}</h2>
              )}
              <div className="home-section-lessons">
                {group.lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    status={lessonStatuses[lesson.id] || 'not_started'}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage
