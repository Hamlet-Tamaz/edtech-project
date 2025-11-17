import React from 'react'
import './FeedbackBlock.css'

interface FeedbackBlockProps {
  isCorrect: boolean
  feedback: string
  onTryAgain: () => void
}

const FeedbackBlock: React.FC<FeedbackBlockProps> = ({
  isCorrect,
  feedback,
  onTryAgain
}) => {
  return (
    <div className={`feedback-block ${isCorrect ? 'correct' : 'incorrect'}`}>
      <div className="feedback-icon">
        {isCorrect ? (
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="4"/>
            <path d="M15 30l10 10 20-20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="4"/>
            <path d="M20 20l20 20M40 20L20 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        )}
      </div>

      <div className="feedback-status">
        {isCorrect ? 'Correct' : 'Incorrect'}
      </div>

      <div className="feedback-message">
        {feedback}
      </div>

      {!isCorrect && (
        <button
          className="feedback-try-again-btn"
          onClick={onTryAgain}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ marginRight: '0.8rem' }}>
            <path d="M8 3V0L4 4l4 4V5c2.206 0 4 1.794 4 4s-1.794 4-4 4-4-1.794-4-4H2c0 3.314 2.686 6 6 6s6-2.686 6-6-2.686-6-6-6z"/>
          </svg>
          TAKE AGAIN
        </button>
      )}
    </div>
  )
}

export default FeedbackBlock
