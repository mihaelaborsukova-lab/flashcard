import { useParams, Link } from 'react-router-dom'
import { Flashcard } from '../components/Flashcard'
import { StudyCompletion } from '../components/StudyCompletion'
import { useStudySession } from '../hooks/useStudySession'

import './StudyPage.css'

export function StudyPage() {
  const { category } = useParams<{ category: string }>()
  
  const {
    currentCard,
    currentIndex,
    totalCards,
    categoryLabel,
    isComplete,
    wrongCards,
    handleAnswer,
    isValidCategory
  } = useStudySession(category)

  if (!isValidCategory) {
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
        <StudyCompletion 
          totalCards={totalCards} 
          categoryLabel={categoryLabel} 
          wrongCount={wrongCards.size} 
        />
      </main>
    )
  }

  return (
    <main className="study">
      <section className="study__content">
        <div className="study__header">
          <h1 className="study__title">{categoryLabel}</h1>
          <p className="study__progress">
            Card {currentIndex + 1} of {totalCards}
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
