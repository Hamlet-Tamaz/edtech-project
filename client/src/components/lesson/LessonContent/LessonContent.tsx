import React from 'react'
import KnowledgeCheckBlock from '../../blocks/KnowledgeCheckBlock'
import type { KnowledgeCheckBlock as KnowledgeCheckBlockType, Lesson } from '../../../types'
import './LessonContent.css'

interface LessonContentProps {
  lesson: Lesson
  blocks: KnowledgeCheckBlockType[]
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson, blocks }) => {
  return (
    <div className="lesson-content">
      {lesson.introText && (
        <div className="lesson-intro">
          <p>
            <strong>{lesson.introText}</strong>
          </p>
        </div>
      )}

      {lesson.descriptionText && (
        <div className="lesson-description">
          {lesson.descriptionText.split('\n\n').map((paragraph, index) => (
            <p key={index} className={paragraph.startsWith('👉') ? 'lesson-emoji' : ''}>
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {lesson.blockSectionTitle && blocks.length > 0 && (
        <div className="lesson-block-section">
          <h3 className="lesson-block-section-title">{lesson.blockSectionTitle}</h3>
          {blocks.map((block) => (
            <KnowledgeCheckBlock key={block.id} block={block} />
          ))}
        </div>
      )}

      {lesson.conclusionText && (
        <div className="lesson-conclusion">
          <hr className="conclusion-divider" />
          <p className="conclusion-text">{lesson.conclusionText}</p>
        </div>
      )}
    </div>
  )
}

export default LessonContent
