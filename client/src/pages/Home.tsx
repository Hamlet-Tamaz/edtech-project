import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { fetchLessons, fetchLessonStatus } from '../services/api'
import HomePage from '../components/home/HomePage'
import type { Lesson } from '../types'

const Home: React.FC = () => {
  const location = useLocation()
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [lessonStatuses, setLessonStatuses] = useState<Record<string, 'not_started' | 'in_progress' | 'completed'>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Clear previous lesson order when on home page
    sessionStorage.removeItem('previousLessonOrder')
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
    <main
      key={location.pathname}
      className="page-content scroll-up"
    >
      <HomePage lessons={lessons} lessonStatuses={lessonStatuses} />
    </main>
  )
}

export default Home
