import { useState, useMemo } from 'react'
import { flashcards, categories } from '../data/flashcards'
import type { Flashcard } from '../data/flashcards'

interface UseStudySessionReturn {
  currentCard: Flashcard | undefined
  currentIndex: number
  totalCards: number
  categoryLabel: string
  isComplete: boolean
  wrongCards: Set<string>
  handleAnswer: (isCorrect: boolean) => void
  isValidCategory: boolean
}

export function useStudySession(categoryId: string | undefined): UseStudySessionReturn {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wrongCards, setWrongCards] = useState<Set<string>>(new Set())

  const categoryCards = useMemo(() => {
    if (!categoryId) return []
    return flashcards.filter((card) => card.category === categoryId)
  }, [categoryId])

  const currentCard = categoryCards[currentIndex]
  const categoryLabel = categories.find((c) => c.id === categoryId)?.label || categoryId || ''
  const isValidCategory = !!categories.find((c) => c.id === categoryId)

  const handleAnswer = (isCorrect: boolean) => {
    if (currentCard) {
      if (!isCorrect) {
        setWrongCards((prev) => new Set(prev).add(currentCard.id))
      }
    }

    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      // Last card was answered, mark as complete
      setCurrentIndex(categoryCards.length)
    }
  }

  const isComplete = currentIndex >= categoryCards.length

  return {
    currentCard,
    currentIndex,
    totalCards: categoryCards.length,
    categoryLabel,
    isComplete,
    wrongCards,
    handleAnswer,
    isValidCategory
  }
}
