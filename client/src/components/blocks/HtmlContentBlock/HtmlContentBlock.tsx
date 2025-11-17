import React from 'react'
import type { HtmlContentBlock as HtmlContentBlockType } from '../../../types'
import './HtmlContentBlock.css'

interface HtmlContentBlockProps {
  block: HtmlContentBlockType
}

const HtmlContentBlock: React.FC<HtmlContentBlockProps> = ({ block }) => {
  return (
    <div
      className="html-content-block"
      dangerouslySetInnerHTML={{ __html: block.htmlContent }}
    />
  )
}

export default HtmlContentBlock
