import React, { useEffect, useState, useRef } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { fetchLessons, fetchLesson, fetchLessonBlocks, fetchAllBlockStates } from '../services/api'
import LessonPage from '../components/lesson/LessonPage'
import Sidebar from '../components/common/Sidebar'
import Header from '../components/common/Header'
import type { Lesson as LessonType, LessonBlock, BlockState } from '../types'

const Lesson: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>()
  const location = useLocation()
  const [lesson, setLesson] = useState<LessonType | null>(null)
  const [lessons, setLessons] = useState<LessonType[]>([])
  const [blocks, setBlocks] = useState<LessonBlock[]>([])
  const [blockStates, setBlockStates] = useState<Record<string, BlockState>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [scrollDirection, setScrollDirection] = useState<'scroll-down' | 'scroll-up'>('scroll-down')
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth)

  // Callback to refresh sidebar status when progress changes
  const handleProgressChange = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  useEffect(() => {
    // Auto-open sidebar on desktop
    const handleResize = () => {
      const width = window.innerWidth
      setViewportWidth(width)
      if (width >= 960) {
        setSidebarOpen(true)
      } else {
        setSidebarOpen(false)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const loadLessonData = async () => {
      if (!lessonId) {
        setError('No lesson ID provided')
        setLoading(false)
        return
      }

      try {
        const [lessonData, lessonsData, blocksData, statesData] = await Promise.all([
          fetchLesson(lessonId),
          fetchLessons(),
          fetchLessonBlocks(lessonId),
          fetchAllBlockStates(lessonId),
        ])

        // Determine scroll direction based on previous lesson
        const previousOrder = sessionStorage.getItem('previousLessonOrder')
        const currentOrder = lessonData.order

        if (previousOrder) {
          const prevOrder = parseInt(previousOrder, 10)
          // If going to a later lesson (higher order), scroll down
          // If going to an earlier lesson (lower order), scroll up
          setScrollDirection(currentOrder > prevOrder ? 'scroll-down' : 'scroll-up')
        } else {
          // Coming from home page, scroll down
          setScrollDirection('scroll-down')
        }

        // Store current lesson order for next navigation
        sessionStorage.setItem('previousLessonOrder', currentOrder.toString())

        setLesson(lessonData)
        setLessons(lessonsData)
        setBlocks(blocksData)
        setBlockStates(statesData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load lesson')
        console.error('Error loading lesson:', err)
      } finally {
        setLoading(false)
      }
    }

    loadLessonData()
  }, [lessonId]) // Only reload when lessonId changes

  const hasMounted = useRef(false)

  // Reload block states when refreshTrigger changes (without reloading everything)
  useEffect(() => {
    if (!lessonId || !hasMounted.current) return

    const reloadBlockStates = async () => {
      try {
        const statesData = await fetchAllBlockStates(lessonId)
        setBlockStates(statesData)
      } catch (err) {
        console.error('Error reloading block states:', err)
      }
    }

    reloadBlockStates()
  }, [refreshTrigger, lessonId])

  useEffect(() => {
    hasMounted.current = true
  }, [])
  useEffect(() => {
    hasMounted.current = true
  }, [])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontSize: '1.6rem'
      }}>
        Loading...
      </div>
    )
  }

  if (error || !lesson) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontSize: '1.6rem',
        color: '#d9534f'
      }}>
        Error: {error || 'Lesson not found'}
      </div>
    )
  }

  return (
    <>
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        lessons={lessons}
        refreshTrigger={refreshTrigger}
      />
      <Header
        onMenuClick={toggleSidebar}
        showBackButton={true}
        pagination={`Lesson ${lesson.order} of ${lessons.length}`}
        sidebarOpen={sidebarOpen}
      />
      <main
        key={location.pathname}
        className={`page-content ${scrollDirection}`}
        style={{
          marginLeft: viewportWidth >= 960 && sidebarOpen ? '28rem' : '0',
          marginTop: '6rem',
          transition: 'margin-left 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <LessonPage
          lesson={lesson}
          totalLessons={lessons.length}
          blocks={blocks}
          blockStates={blockStates}
          onProgressChange={handleProgressChange}
        />
      </main>
    </>
  )
}

export default Lesson
