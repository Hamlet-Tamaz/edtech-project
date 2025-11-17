import React from 'react'
import type { Question } from '../../../types'
import './QuestionBlock.css'

interface QuestionBlockProps {
  question: Question
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({ question }) => {
  return (
    <div className="question-block">
      <h2 className="question-text">{question.text}</h2>
      {question.media && question.media.type === 'image' && (
        <div className="question-media">
          <img
            src={question.media.url}
            alt="Question illustration"
            className="question-image"
          />
        </div>
      )}
    </div>
  )
}

export default QuestionBlock
