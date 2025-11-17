import React from 'react'
import KnowledgeCheckBlock from '../../blocks/KnowledgeCheckBlock'
import HtmlContentBlock from '../../blocks/HtmlContentBlock'
import type {
  LessonBlock,
  KnowledgeCheckBlock as KnowledgeCheckBlockType,
  HtmlContentBlock as HtmlContentBlockType
} from '../../../types'
import './LessonContent.css'

interface LessonContentProps {
  blocks: LessonBlock[]
}

const LessonContent: React.FC<LessonContentProps> = ({ blocks }) => {
  return (
    <div className="lesson-content">
      {blocks.map((block, index) => {
        if (block.type === 'qa') {
          return (
            <KnowledgeCheckBlock
              key={(block.data as KnowledgeCheckBlockType).id}
              block={block.data as KnowledgeCheckBlockType}
            />
          )
        } else if (block.type === 'html_content') {
          return (
            <HtmlContentBlock
              key={`html-${index}-${(block.data as HtmlContentBlockType).id}`}
              block={block.data as HtmlContentBlockType}
            />
          )
        }
        return null
      })}
    </div>
  )
}

export default LessonContent
