import React from 'react'
import type { Answer } from '../../../types'
import './AnswerOption.css'

interface AnswerOptionProps {
  answer: Answer
  isSelected: boolean
  isSubmitted: boolean
  isCorrect?: boolean
  onSelect: (answerId: string) => void
}

const AnswerOption: React.FC<AnswerOptionProps> = ({
  answer,
  isSelected,
  isSubmitted,
  isCorrect,
  onSelect
}) => {
  const handleClick = () => {
    if (!isSubmitted) {
      onSelect(answer.id)
    }
  }

  const getClassName = () => {
    const classes = ['answer-option']

    if (isSelected) {
      classes.push('selected')
    }

    if (isSubmitted) {
      classes.push('submitted')

      if (isSelected) {
        if (isCorrect) {
          classes.push('correct')
        } else {
          classes.push('incorrect')
        }
      }
    }

    return classes.join(' ')
  }

  const renderIcon = () => {
    if (!isSubmitted || !isSelected) {
      return null
    }

    if (isCorrect) {
      return (
        <span className="answer-icon correct-icon">
          ✓
        </span>
      )
    } else {
      return (
        <span className="answer-icon incorrect-icon">
          ✕
        </span>
      )
    }
  }

  return (
    <div
      className={getClassName()}
      onClick={handleClick}
    >
      <input
        type="radio"
        name="answer"
        checked={isSelected}
        onChange={() => {}}
        disabled={isSubmitted}
        className="answer-radio"
      />
      <span className="answer-text">{answer.text}</span>
      {renderIcon()}
    </div>
  )
}

export default AnswerOption
