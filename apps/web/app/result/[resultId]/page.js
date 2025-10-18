"use client";
import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";

export default function ResultPage({ params }) {
  const { resultId } = params || {};
  const { requireAuth } = useAuth();
  const [result, setResult] = useState(null);

  useEffect(() => {
    requireAuth();
    api.getResultDetails(resultId).then(setResult);
  }, [resultId]);

  if (!result) return <p>Loading result...</p>;

  const { score, totalMarks, breakdown } = result;
  const correct = breakdown.filter((b) => b.userAnswerIndex === b.correctAnswerIndex).length;
  const unattempted = breakdown.filter((b) => b.userAnswerIndex === undefined).length;
  const incorrect = totalMarks - correct - unattempted;

  return (
    <section>
      <h1>Results</h1>
      <ScoreSummary score={score} total={totalMarks} correct={correct} incorrect={incorrect} unattempted={unattempted} />

      <h2>Detailed Review</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {breakdown.map((item, idx) => (
          <AnswerReview key={idx} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}

function ScoreSummary({ score, total, correct, incorrect, unattempted }) {
  const pct = total ? Math.round((score / total) * 100) : 0;
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, marginBottom: 16 }}>
      <strong>Score: {score} / {total}</strong>
      <div>{pct}%</div>
      <div style={{ display: 'flex', gap: 12, marginTop: 8, color: '#444' }}>
        <span>Correct: {correct}</span>
        <span>Incorrect: {incorrect}</span>
        <span>Unattempted: {unattempted}</span>
      </div>
    </div>
  );
}

function AnswerReview({ item, index }) {
  const correct = item.correctAnswerIndex === item.userAnswerIndex;
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Question {index + 1}</h3>
      <p>{item.questionText}</p>
      <ul>
        {item.options.map((opt, idx) => {
          const isUser = idx === item.userAnswerIndex;
          const isCorrect = idx === item.correctAnswerIndex;
          return (
            <li key={idx} style={{
              fontWeight: isCorrect ? 700 : 400,
              color: isCorrect ? 'green' : isUser && !isCorrect ? 'crimson' : undefined
            }}>
              {opt}
              {isUser ? ' (your answer)' : ''}
              {isCorrect ? ' (correct)' : ''}
            </li>
          );
        })}
      </ul>
      {item.explanation && (
        <details>
          <summary>Explanation</summary>
          <p>{item.explanation}</p>
        </details>
      )}
    </div>
  );
}
