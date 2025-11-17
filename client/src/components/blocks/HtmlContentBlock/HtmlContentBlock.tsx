import React, { useState, useEffect, useRef } from 'react'
import type { HtmlContentBlock as HtmlContentBlockType } from '../../../types'
import ImageModal from '../../common/ImageModal'
import './HtmlContentBlock.css'

interface HtmlContentBlockProps {
  block: HtmlContentBlockType
}

const HtmlContentBlock: React.FC<HtmlContentBlockProps> = ({ block }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalImageUrl, setModalImageUrl] = useState('')
  const [modalImageAlt, setModalImageAlt] = useState('')
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!contentRef.current) return

    const images = contentRef.current.querySelectorAll('img')
    const cleanupFunctions: Array<() => void> = []

    images.forEach((img) => {
      // Add zoom-in cursor class
      img.classList.add('html-content-image')
      // Make keyboard accessible
      img.setAttribute('tabindex', '0')
      img.setAttribute('role', 'button')
      img.setAttribute('aria-label', `View ${img.alt || 'image'} in full size`)

      // Add click handler
      const handleClick = (e: Event) => {
        e.preventDefault()
        e.stopPropagation()
        const target = e.target as HTMLImageElement
        setModalImageUrl(target.src)
        setModalImageAlt(target.alt || 'Image')
        setIsModalOpen(true)
      }

      // Add keyboard handler
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          e.stopPropagation()
          const target = e.target as HTMLImageElement
          setModalImageUrl(target.src)
          setModalImageAlt(target.alt || 'Image')
          setIsModalOpen(true)
        }
      }

      img.addEventListener('click', handleClick)
      img.addEventListener('keydown', handleKeyDown)

      cleanupFunctions.push(() => {
        img.removeEventListener('click', handleClick)
        img.removeEventListener('keydown', handleKeyDown)
      })
    })

    return () => {
      cleanupFunctions.forEach(cleanup => cleanup())
    }
  }, [block.htmlContent])

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="html-content-block-wrapper">
        <div
          ref={contentRef}
          className="html-content-block-inner"
          dangerouslySetInnerHTML={{ __html: block.htmlContent }}
        />
      </div>
      <ImageModal
        imageUrl={modalImageUrl}
        alt={modalImageAlt}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  )
}

export default HtmlContentBlock
