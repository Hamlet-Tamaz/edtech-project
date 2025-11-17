import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { fetchLessonStatus } from '../../../services/api'
import type { Lesson } from '../../../types'
import './Sidebar.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  lessons: Lesson[]
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, lessons }) => {
  const location = useLocation()
  const [lessonStatuses, setLessonStatuses] = useState<Record<string, {
    status: 'not_started' | 'in_progress' | 'completed'
    completedCount: number
    totalCount: number
  }>>({})

  useEffect(() => {
    const loadStatuses = async () => {
      const statuses: typeof lessonStatuses = {}
      await Promise.all(
        lessons.map(async (lesson) => {
          try {
            const statusData = await fetchLessonStatus(lesson.id)
            statuses[lesson.id] = statusData
          } catch (err) {
            console.error(`Error fetching status for lesson ${lesson.id}:`, err)
          }
        })
      )
      setLessonStatuses(statuses)
    }

    if (lessons.length > 0) {
      loadStatuses()
    }
  }, [lessons])

  const isLessonActive = (lessonId: string) => {
    return location.pathname === `/lessons/${lessonId}`
  }

  // Calculate overall completion percentage
  const calculateOverallProgress = () => {
    const totalCompleted = Object.values(lessonStatuses).reduce(
      (sum, lesson) => sum + (lesson.completedCount || 0),
      0
    )
    const totalBlocks = Object.values(lessonStatuses).reduce(
      (sum, lesson) => sum + (lesson.totalCount || 0),
      0
    )

    if (totalBlocks === 0) return 0
    return Math.round((totalCompleted / totalBlocks) * 100)
  }

  const overallProgress = calculateOverallProgress()

  // Calculate circular progress for individual lessons
  const getLessonProgress = (lessonId: string) => {
    const status = lessonStatuses[lessonId]
    if (!status || status.totalCount === 0) return 0
    return Math.round((status.completedCount / status.totalCount) * 100)
  }

  const renderProgressCircle = (lessonId: string) => {
    const status = lessonStatuses[lessonId]?.status
    const progress = getLessonProgress(lessonId)

    if (status === 'completed') {
      return (
        <span className="lesson-progress-icon completed">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="10" fill="#5cb85c"/>
            <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      )
    } else if (status === 'in_progress') {
      const circumference = 2 * Math.PI * 9
      const offset = circumference - (progress / 100) * circumference

      return (
        <span className="lesson-progress-icon in-progress">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="9" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
            <circle
              cx="10"
              cy="10"
              r="9"
              fill="none"
              stroke="var(--brand-color)"
              strokeWidth="2"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 10 10)"
            />
          </svg>
        </span>
      )
    } else {
      return (
        <span className="lesson-progress-icon not-started">
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="9" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
          </svg>
        </span>
      )
    }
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
          <div className="sidebar-header-bg"></div>
          <button className="sidebar-search" aria-label="Search">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <Link to="/" className="sidebar-title">
            Rise Developer Challenge - Hamlet Tamazian
          </Link>


          <div className="sidebar-progress">
            {overallProgress}% COMPLETE
          </div>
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
              {renderProgressCircle(lesson.id)}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
