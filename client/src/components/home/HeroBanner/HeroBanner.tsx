import React from 'react'
import { useNavigate } from 'react-router-dom'
import AuthorInfo from '../../common/AuthorInfo'
import './HeroBanner.css'

interface HeroBannerProps {
  firstLessonId?: string
}

const HeroBanner: React.FC<HeroBannerProps> = ({ firstLessonId }) => {
  const navigate = useNavigate()

  const handleResumeClick = () => {
    if (firstLessonId) {
      navigate(`/lessons/${firstLessonId}`)
    }
  }

  return (
    <div className="hero-banner">
      <div className="hero-banner-overlay">
        <div className="hero-banner-content">
          <div className="hero-content-left">
            <AuthorInfo className="hero-author" />
            <h1 className="hero-title">Rise Developer Challenge - Hamlet Tamazian</h1>
            <button
              className="hero-resume-btn"
              onClick={handleResumeClick}
              disabled={!firstLessonId}
            >
              RESUME COURSE
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroBanner
