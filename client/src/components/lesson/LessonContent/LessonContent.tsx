import React from 'react'
import KnowledgeCheckBlock from '../../blocks/KnowledgeCheckBlock'
import HtmlContentBlock from '../../blocks/HtmlContentBlock'
import type {
  LessonBlock,
  KnowledgeCheckBlock as KnowledgeCheckBlockType,
  HtmlContentBlock as HtmlContentBlockType,
  BlockState
} from '../../../types'
import './LessonContent.css'

interface LessonContentProps {
  blocks: LessonBlock[]
  blockStates: Record<string, BlockState>
  onProgressChange: () => void
}

const LessonContent: React.FC<LessonContentProps> = ({ blocks, blockStates, onProgressChange }) => {
  return (
    <div className="lesson-content">
      {blocks.map((block, index) => {
        if (block.type === 'qa') {
          const blockData = block.data as KnowledgeCheckBlockType
          return (
            <KnowledgeCheckBlock
              key={blockData.id}
              block={blockData}
              initialState={blockStates[blockData.id] || null}
              onProgressChange={onProgressChange}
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
