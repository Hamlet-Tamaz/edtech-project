import React, { useEffect, useState, useRef, useCallback } from 'react'
import QuestionBlock from '../QuestionBlock'
import AnswerOption from '../AnswerOption'
import FeedbackBlock from '../FeedbackBlock'
import { saveBlockState } from '../../../services/api'
import { debounce } from '../../../utils/debounce'
import type { KnowledgeCheckBlock as KnowledgeCheckBlockType, BlockState } from '../../../types'
import './KnowledgeCheckBlock.css'

interface KnowledgeCheckBlockProps {
  block: KnowledgeCheckBlockType
  initialState: BlockState | null
  onProgressChange: () => void
}

const KnowledgeCheckBlock: React.FC<KnowledgeCheckBlockProps> = ({ block, initialState, onProgressChange }) => {
  // Initialize state from batch-loaded initialState
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(
    initialState?.selectedAnswerId || null
  )
  const [isSubmitted, setIsSubmitted] = useState(initialState?.isSubmitted || false)
  const [isCorrect, setIsCorrect] = useState(initialState?.isCorrect || false)
  const [feedbackShown, setFeedbackShown] = useState(initialState?.feedbackShown || false)

  // Track if we've mounted to prevent saving initial state
  const hasMounted = useRef(false)
  // Track if we're currently syncing from initialState to prevent saving during sync
  const isSyncing = useRef(false)

  // Sync state with initialState prop when it changes (e.g., after page refresh)
  useEffect(() => {
    isSyncing.current = true
    if (initialState) {
      setSelectedAnswerId(initialState.selectedAnswerId || null)
      setIsSubmitted(initialState.isSubmitted || false)
      setIsCorrect(initialState.isCorrect || false)
      setFeedbackShown(initialState.feedbackShown || false)
    } else {
      // If initialState is null, reset to default state
      setSelectedAnswerId(null)
      setIsSubmitted(false)
      setIsCorrect(false)
      setFeedbackShown(false)
    }
    // Mark as mounted after syncing with initial state
    hasMounted.current = true
    // Allow a small delay before allowing saves again (to prevent saving during sync)
    setTimeout(() => {
      isSyncing.current = false
    }, 100)
  }, [initialState])

  // Create debounced save function (500ms delay for non-critical changes)
  const debouncedSave = useRef(
    debounce((blockId: string, state: BlockState) => {
      saveBlockState(blockId, state).catch(error => {
        console.error('Error saving block state:', error)
      })
    }, 500)
  ).current

  // Immediate save function for critical changes (submissions, feedback)
  const immediateSave = useCallback((state: BlockState) => {
    // Cancel any pending debounced saves
    debouncedSave.cancel()

    // Save immediately
    saveBlockState(block.id, state).catch(error => {
      console.error('Error saving block state:', error)
    })
  }, [block.id, debouncedSave])

  // Note: hasMounted is now set in the initialState sync effect above

  // Save state when it changes (debounced for selections, immediate for submissions)
  useEffect(() => {
    // Skip saving on initial mount or during sync - only save when state actually changes
    if (!hasMounted.current || isSyncing.current) {
      return
    }

    const state: BlockState = {
      selectedAnswerId,
      isSubmitted,
      isCorrect,
      feedbackShown,
    }

    // Use immediate save for submissions and feedback (critical actions)
    // Use debounced save for answer selections (non-critical)
    if (isSubmitted || feedbackShown) {
      immediateSave(state)
    } else {
      debouncedSave(block.id, state)
    }
  }, [block.id, selectedAnswerId, isSubmitted, isCorrect, feedbackShown, debouncedSave, immediateSave])

  // Cleanup debounced function on unmount
  useEffect(() => {
    return () => {
      debouncedSave.cancel()
    }
  }, [debouncedSave])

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

      // Trigger sidebar refresh when a correct answer is submitted
      if (selectedAnswer.isCorrect) {
        // Use a small delay to ensure the state is saved first
        setTimeout(() => {
          onProgressChange()
        }, 100)
      }
    }
  }

  const handleTryAgain = () => {
    setSelectedAnswerId(null)
    setIsSubmitted(false)
    setIsCorrect(false)
    setFeedbackShown(false)
  }

  return (
    <div className="knowledge-check-block">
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
            <div className={`submit-btn-wrapper ${!selectedAnswerId ? 'disabled' : ''}`}>
              <button
                className="submit-btn"
                onClick={handleSubmit}
                disabled={!selectedAnswerId}
              >
                SUBMIT
              </button>
              {!selectedAnswerId && (
                <div className="submit-tooltip">
                  <svg className="tooltip-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <text x="8" y="12" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">!</text>
                  </svg>
                  <span>Please answer the question to continue</span>
                </div>
              )}
            </div>
          </div>
        )}

        {feedbackShown && (
          <FeedbackBlock
            isCorrect={isCorrect}
            feedback={block.feedback}
            onTryAgain={handleTryAgain}
          />
        )}
      </div>
    </div>
  )
}

export default KnowledgeCheckBlock
