import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { flashcards, categories } from '../data/flashcards'
import type { Category } from '../data/flashcards'
import { Flashcard } from '../components/Flashcard'

import './StudyPage.css'

export function StudyPage() {
  const { category } = useParams<{ category: Category }>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wrongCards, setWrongCards] = useState<Set<string>>(new Set())

  const categoryCards = useMemo(() => {
    if (!category) return []
    return flashcards.filter((card) => card.category === category)
  }, [category])

  const currentCard = categoryCards[currentIndex]
  const categoryLabel = categories.find((c) => c.id === category)?.label || category

  const handleAnswer = (isCorrect: boolean) => {
    if (currentCard) {
      if (!isCorrect) {
        setWrongCards((prev) => new Set(prev).add(currentCard.id))
      }
    }

    if (currentIndex < categoryCards.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const isComplete = currentIndex >= categoryCards.length

  if (!category || !categories.find((c) => c.id === category)) {
    return (
      <main className="study">
        <section className="study__content">
          <h1>Category not found</h1>
          <Link to="/study/categories">← Back to Categories</Link>
        </section>
      </main>
    )
  }

  if (isComplete) {
    return (
      <main className="study">
        <section className="study__content">
          <h1 className="study__title">Study Complete!</h1>
          <p className="study__subtitle">
            You've reviewed all {categoryCards.length} cards in {categoryLabel}.
          </p>
          {wrongCards.size > 0 && (
            <div className="study__stats">
              <p>
                Cards marked incorrect: <strong>{wrongCards.size}</strong>
              </p>
            </div>
          )}
          <div className="study__actions">
            <Link to="/study/categories" className="study__button">
              Choose Another Category
            </Link>
            <Link to="/" className="study__button study__button--secondary">
              Back to Home
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="study">
      <section className="study__content">
        <div className="study__header">
          <h1 className="study__title">{categoryLabel}</h1>
          <p className="study__progress">
            Card {currentIndex + 1} of {categoryCards.length}
          </p>
        </div>

        {currentCard && <Flashcard card={currentCard} onAnswer={handleAnswer} />}

        <div className="study__footer">
          <Link to="/study/categories" className="study__link">
            ← Back to Categories
          </Link>
        </div>
      </section>
    </main>
  )
}
