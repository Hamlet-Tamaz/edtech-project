import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './ImageModal.css'

interface ImageModalProps {
  imageUrl: string
  alt: string
  isOpen: boolean
  onClose: () => void
}

const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, alt, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden'
      // Close on Escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose()
        }
      }
      document.addEventListener('keydown', handleEscape)
      return () => {
        document.body.style.overflow = ''
        document.removeEventListener('keydown', handleEscape)
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modalContent = (
    <div className="image-modal-overlay" onClick={onClose}>
      <button
        className="image-modal-close"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div className="image-modal-content">
        <img
          src={imageUrl}
          alt={alt}
          className="image-modal-image"
          onClick={onClose}
        />
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default ImageModal
