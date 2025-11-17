import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Lesson } from '../../../types'
import './Sidebar.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  lessons: Lesson[]
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, lessons }) => {
  const location = useLocation()
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())

  // TODO: Fetch completion status from API based on user block states
  useEffect(() => {
    // For now, lessons are never completed
    // In the future, check if all blocks in a lesson are completed
    setCompletedLessons(new Set())
  }, [])

  const isLessonActive = (lessonId: string) => {
    return location.pathname === `/lessons/${lessonId}`
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            Rise Developer Challenge V2
          </Link>
          <button className="sidebar-search" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="sidebar-progress">
          100% COMPLETE
        </div>

        <nav className="sidebar-nav">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.id}`}
              className={`sidebar-lesson ${isLessonActive(lesson.id) ? 'active' : ''}`}
              onClick={() => {
                // Close sidebar on mobile after clicking
                if (window.innerWidth < 960) {
                  onClose()
                }
              }}
            >
              <div className="sidebar-lesson-content">
                <span className="sidebar-lesson-icon">☰</span>
                <span className="sidebar-lesson-title">{lesson.title} 😎</span>
              </div>
              {completedLessons.has(lesson.id) && (
                <span className="sidebar-lesson-check">✓</span>
              )}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
