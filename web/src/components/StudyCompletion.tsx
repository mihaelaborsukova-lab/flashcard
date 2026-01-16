import { Link } from 'react-router-dom'

interface StudyCompletionProps {
  totalCards: number
  categoryLabel: string
  wrongCount: number
}

export function StudyCompletion({ totalCards, categoryLabel, wrongCount }: StudyCompletionProps) {
  return (
    <section className="study__content">
      <h1 className="study__title">Study Complete!</h1>
      <p className="study__subtitle">
        You've reviewed all {totalCards} cards in {categoryLabel}.
      </p>
      {wrongCount > 0 && (
        <div className="study__stats">
          <p>
            Cards marked incorrect: <strong>{wrongCount}</strong>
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
  )
}
