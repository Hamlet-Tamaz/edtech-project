import React, { useState } from 'react'
import type { Question } from '../../../types'
import ImageModal from '../../common/ImageModal'
import './QuestionBlock.css'

interface QuestionBlockProps {
  question: Question
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({ question }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleImageClick = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="question-block">
        <h2 className="question-text">{question.text}</h2>
        {question.media && question.media.type === 'image' && question.media.url && (
          <div className="question-media">
            <img
              src={question.media.url}
              alt="Question illustration"
              className="question-image"
              onClick={handleImageClick}
            />
          </div>
        )}
      </div>
      {question.media && question.media.type === 'image' && question.media.url && (
        <ImageModal
          imageUrl={question.media.url}
          alt="Question illustration"
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </>
  )
}

export default QuestionBlock
