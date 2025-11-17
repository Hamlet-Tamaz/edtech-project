import React, { useEffect, useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { fetchLessonStatus } from '../../../services/api'
import type { Lesson } from '../../../types'
import './Sidebar.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  lessons: Lesson[]
  refreshTrigger?: number
}

interface GroupedLessons {
  section: string
  sectionOrder: number
  lessons: Lesson[]
}

interface ProgressCircleProps {
  status: 'not_started' | 'in_progress' | 'completed' | undefined
  progress: number
  tooltipText: string
}

const ProgressCircle: React.FC<ProgressCircleProps> = ({ status, progress, tooltipText }) => {
  const wrapperRef = useRef<HTMLSpanElement>(null)
  const [tooltipPosition, setTooltipPosition] = useState<{ left: number; top: number } | null>(null)

  const handleMouseEnter = () => {
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect()
      setTooltipPosition({
        left: rect.right + 12,
        top: rect.top + rect.height / 2
      })
    }
  }

  const handleMouseLeave = () => {
    setTooltipPosition(null)
  }

  const tooltip = tooltipPosition && createPortal(
    <span
      className="lesson-progress-tooltip"
      style={{
        left: `${tooltipPosition.left}px`,
        top: `${tooltipPosition.top}px`,
        transform: 'translateY(-50%)'
      }}
    >
      {tooltipText}
    </span>,
    document.body
  )

  if (status === 'completed') {
    return (
      <>
        <span
          className="lesson-progress-icon-wrapper"
          ref={wrapperRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span className="lesson-progress-icon completed">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="10"/>
              <path d="M6 10l3 3 5-6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </span>
        {tooltip}
      </>
    )
  } else if (status === 'in_progress') {
    const circumference = 2 * Math.PI * 9
    const offset = circumference - (progress / 100) * circumference

    return (
      <>
        <span
          className="lesson-progress-icon-wrapper"
          ref={wrapperRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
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
        </span>
        {tooltip}
      </>
    )
  } else {
    return (
      <>
        <span
          className="lesson-progress-icon-wrapper"
          ref={wrapperRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span className="lesson-progress-icon not-started">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="9" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
            </svg>
          </span>
        </span>
        {tooltip}
      </>
    )
  }
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, lessons, refreshTrigger = 0 }) => {
  const location = useLocation()
  const [lessonStatuses, setLessonStatuses] = useState<Record<string, {
    status: 'not_started' | 'in_progress' | 'completed'
    completedCount: number
    totalCount: number
  }>>({})
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set())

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
  }, [lessons, refreshTrigger])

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

  const toggleSection = (section: string) => {
    setCollapsedSections((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(section)) {
        newSet.delete(section)
      } else {
        newSet.add(section)
      }
      return newSet
    })
  }

  const groupedLessons = groupLessonsBySection()

  const formatStatus = (status: 'not_started' | 'in_progress' | 'completed' | undefined): string => {
    if (!status) return 'Not Started'
    switch (status) {
      case 'not_started':
        return 'Not Started'
      case 'in_progress':
        return 'In Progress'
      case 'completed':
        return 'Completed'
      default:
        return 'Not Started'
    }
  }

  const renderProgressCircle = (lessonId: string) => {
    const status = lessonStatuses[lessonId]?.status
    const progress = getLessonProgress(lessonId)
    const statusText = formatStatus(status)
    const tooltipText = `${statusText} - ${progress}%`

    return (
      <ProgressCircle
        status={status}
        progress={progress}
        tooltipText={tooltipText}
      />
    )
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
            <hr className="sidebar-progress-bar-base" />
            <hr
              className="sidebar-progress-bar-fill"
              style={{ width: `${overallProgress}%` }}
            />
            {overallProgress}% COMPLETE
          </div>
        </div>


        <nav className="sidebar-nav">
          {groupedLessons.map((group) => (
            <div
              key={group.section || 'ungrouped'}
              className={`sidebar-section ${group.section && collapsedSections.has(group.section) ? 'collapsed' : ''}`}
            >
              {group.section && (
                <button
                  className="sidebar-section-header"
                  onClick={() => toggleSection(group.section)}
                  {...(collapsedSections.has(group.section) ? { 'aria-expanded': false } : { 'aria-expanded': true })}
                >
                  <span className="sidebar-section-title">{group.section}</span>
                  <span className={`sidebar-section-toggle ${collapsedSections.has(group.section) ? 'collapsed' : ''}`}>
                    ▼
                  </span>
                </button>
              )}
              <div className="sidebar-section-lessons">
                {group.lessons.map((lesson) => (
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
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
