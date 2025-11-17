import React, { useEffect, useState } from 'react'
import QuestionBlock from '../QuestionBlock'
import AnswerOption from '../AnswerOption'
import FeedbackBlock from '../FeedbackBlock'
import { fetchBlockState, saveBlockState } from '../../../services/api'
import type { KnowledgeCheckBlock as KnowledgeCheckBlockType, BlockState } from '../../../types'
import './KnowledgeCheckBlock.css'

interface KnowledgeCheckBlockProps {
  block: KnowledgeCheckBlockType
}

const KnowledgeCheckBlock: React.FC<KnowledgeCheckBlockProps> = ({ block }) => {
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [feedbackShown, setFeedbackShown] = useState(false)
  const [loading, setLoading] = useState(true)

  // Load saved state on mount
  useEffect(() => {
    const loadState = async () => {
      try {
        const savedState = await fetchBlockState(block.id)
        if (savedState) {
          setSelectedAnswerId(savedState.selectedAnswerId)
          setIsSubmitted(savedState.isSubmitted)
          setIsCorrect(savedState.isCorrect)
          setFeedbackShown(savedState.feedbackShown)
        }
      } catch (error) {
        console.error('Error loading block state:', error)
      } finally {
        setLoading(false)
      }
    }

    loadState()
  }, [block.id])

  // Save state to API whenever it changes
  useEffect(() => {
    if (!loading) {
      const state: BlockState = {
        selectedAnswerId,
        isSubmitted,
        isCorrect,
        feedbackShown,
      }

      saveBlockState(block.id, state).catch(error => {
        console.error('Error saving block state:', error)
      })
    }
  }, [block.id, selectedAnswerId, isSubmitted, isCorrect, feedbackShown, loading])

  const handleSelectAnswer = (answerId: string) => {
    setSelectedAnswerId(answerId)
  }

  const handleSubmit = () => {
    if (!selectedAnswerId) return

    const selectedAnswer = block.answers.find(a => a.id === selectedAnswerId)
    if (selectedAnswer) {
      setIsCorrect(selectedAnswer.isCorrect)
      setIsSubmitted(true)
      setFeedbackShown(true)
    }
  }

  const handleTryAgain = () => {
    setSelectedAnswerId(null)
    setIsSubmitted(false)
    setIsCorrect(false)
    setFeedbackShown(false)
  }

  if (loading) {
    return (
      <div className="knowledge-check-block">
        <div className="knowledge-check-loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="knowledge-check-block">
      <div className="knowledge-check-header">
        <h3 className="knowledge-check-title">Knowledge Check Block</h3>
      </div>

      <div className="knowledge-check-content">
        <QuestionBlock question={block.question} />

        <div className="knowledge-check-answers">
          {block.answers.map((answer) => (
            <AnswerOption
              key={answer.id}
              answer={answer}
              isSelected={selectedAnswerId === answer.id}
              isSubmitted={isSubmitted}
              isCorrect={answer.isCorrect}
              onSelect={handleSelectAnswer}
            />
          ))}
        </div>

        {!isSubmitted && (
          <div className="knowledge-check-submit">
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={!selectedAnswerId}
            >
              SUBMIT
            </button>
          </div>
        )}

        {feedbackShown && (
          <FeedbackBlock
            isCorrect={isCorrect}
            feedback={block.feedback}
            onTryAgain={handleTryAgain}
          />
        )}

        {isSubmitted && (
          <div className="knowledge-check-footer">
            <hr className="footer-divider" />
            <p className="footer-text">That's all folks!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default KnowledgeCheckBlock
