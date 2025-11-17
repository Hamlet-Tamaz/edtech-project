import React, { useEffect, useState } from 'react'
import { fetchLessons, fetchLessonStatus } from '../services/api'
import HomePage from '../components/home/HomePage'
import Sidebar from '../components/common/Sidebar'
import Header from '../components/common/Header'
import type { Lesson } from '../types'

const Home: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [lessonStatuses, setLessonStatuses] = useState<Record<string, 'not_started' | 'in_progress' | 'completed'>>({})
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
    const loadLessons = async () => {
      try {
        const data = await fetchLessons()
        setLessons(data)

        // Fetch status for each lesson
        const statuses: Record<string, 'not_started' | 'in_progress' | 'completed'> = {}
        await Promise.all(
          data.map(async (lesson) => {
            try {
              const statusData = await fetchLessonStatus(lesson.id)
              statuses[lesson.id] = statusData.status
            } catch (err) {
              console.error(`Error fetching status for lesson ${lesson.id}:`, err)
              statuses[lesson.id] = 'not_started'
            }
          })
        )
        setLessonStatuses(statuses)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load lessons')
        console.error('Error loading lessons:', err)
      } finally {
        setLoading(false)
      }
    }

    loadLessons()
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

  if (error) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        fontSize: '1.6rem',
        color: '#d9534f'
      }}>
        Error: {error}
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
        showBackButton={false}
        sidebarOpen={sidebarOpen}
      />
      <main style={{
        marginLeft: window.innerWidth >= 960 && sidebarOpen ? '28rem' : '0',
        marginTop: '6rem',
        transition: 'margin-left 0.3s ease'
      }}>
        <HomePage lessons={lessons} lessonStatuses={lessonStatuses} />
      </main>
    </>
  )
}

export default Home
