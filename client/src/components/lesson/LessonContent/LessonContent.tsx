import React from 'react'
import KnowledgeCheckBlock from '../../blocks/KnowledgeCheckBlock'
import type { KnowledgeCheckBlock as KnowledgeCheckBlockType } from '../../../types'
import './LessonContent.css'

interface LessonContentProps {
  blocks: KnowledgeCheckBlockType[]
}

const LessonContent: React.FC<LessonContentProps> = ({ blocks }) => {
  return (
    <div className="lesson-content">
      <div className="lesson-intro">
        <p>
          <strong>In Rise, we use blocks to create custom lessons.</strong> Blocks are components you stack to create unique lessons that look gorgeous on every device, in every orientation.
        </p>
      </div>

      <div className="lesson-description">
        <p>Below is an example of Rise's knowledge check block for you to play with. We can't wait to see what you can do!</p>
        <p className="lesson-emoji">👉 Consider how your block will look with different types of content.</p>
      </div>

      {blocks.map((block) => (
        <KnowledgeCheckBlock key={block.id} block={block} />
      ))}
    </div>
  )
}

export default LessonContent
