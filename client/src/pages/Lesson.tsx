import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchLessons, fetchLesson, fetchLessonBlocks } from '../services/api'
import LessonPage from '../components/lesson/LessonPage'
import Sidebar from '../components/common/Sidebar'
import Header from '../components/common/Header'
import type { Lesson as LessonType, LessonBlock } from '../types'

const Lesson: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>()
  const [lesson, setLesson] = useState<LessonType | null>(null)
  const [lessons, setLessons] = useState<LessonType[]>([])
  const [blocks, setBlocks] = useState<LessonBlock[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    // Auto-open sidebar on desktop
    const handleResize = () => {
      if (window.innerWidth >= 960) {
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
        const [lessonData, lessonsData, blocksData] = await Promise.all([
          fetchLesson(lessonId),
          fetchLessons(),
          fetchLessonBlocks(lessonId),
        ])

        setLesson(lessonData)
        setLessons(lessonsData)
        setBlocks(blocksData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load lesson')
        console.error('Error loading lesson:', err)
      } finally {
        setLoading(false)
      }
    }

    loadLessonData()
  }, [lessonId])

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
      />
      <Header
        onMenuClick={toggleSidebar}
        showBackButton={true}
        pagination={`Lesson ${lesson.order} of ${lessons.length}`}
        sidebarOpen={sidebarOpen}
      />
      <main style={{
        marginLeft: window.innerWidth >= 960 && sidebarOpen ? '28rem' : '0',
        marginTop: '6rem',
        transition: 'margin-left 0.3s ease'
      }}>
        <LessonPage
          lesson={lesson}
          totalLessons={lessons.length}
          blocks={blocks}
        />
      </main>
    </>
  )
}

export default Lesson
