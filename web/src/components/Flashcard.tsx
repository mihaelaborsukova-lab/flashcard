import { useState } from 'react'
import type { Flashcard as FlashcardType } from '../data/flashcards'

import './Flashcard.css'

interface FlashcardProps {
  card: FlashcardType
  onAnswer: (isCorrect: boolean) => void
}

export function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true)
    }
  }

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect)
    setIsFlipped(false)
  }

  return (
    <div className="flashcard-container">
      <div className="flashcard-wrapper">
        <div
          className={`flashcard ${isFlipped ? 'flashcard--flipped' : ''}`}
          onClick={handleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleFlip()
            }
          }}
          aria-label={isFlipped ? 'Flashcard showing English translation' : 'Flashcard showing Spanish word'}
        >
          <div className="flashcard__front">
            <div className="flashcard__content">
              <p className="flashcard__text">{card.spanish}</p>
              {!isFlipped && (
                <p className="flashcard__hint">Click to reveal translation</p>
              )}
            </div>
          </div>
          <div className="flashcard__back">
            <div className="flashcard__content">
              <p className="flashcard__text">{card.english}</p>
            </div>
          </div>
        </div>
      </div>

      {isFlipped && (
        <div className="flashcard__actions">
          <button
            type="button"
            className="flashcard__button flashcard__button--correct"
            onClick={() => handleAnswer(true)}
            aria-label="Mark as correct"
          >
            ✅ I got it right
          </button>
          <button
            type="button"
            className="flashcard__button flashcard__button--incorrect"
            onClick={() => handleAnswer(false)}
            aria-label="Mark as incorrect"
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  )
}
