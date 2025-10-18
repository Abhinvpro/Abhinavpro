"use client";
import { useEffect, useMemo, useState } from "react";
import { api } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";

export default function TestPage({ params }) {
  const { requireAuth } = useAuth();
  const { testId } = params || {};
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    requireAuth();
    api.getTestDetails(testId).then((t) => {
      setTest(t);
      setRemaining(t.durationInMinutes * 60);
    });
  }, [testId]);

  useEffect(() => {
    if (!remaining) return;
    const id = setInterval(() => {
      setRemaining((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [remaining > 0]);

  useEffect(() => {
    if (remaining === 0 && test && !submitting) {
      onSubmit();
    }
  }, [remaining, test]);

  const onAnswer = (questionId, answerIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
  };

  const toggleMark = () => {
    const id = q?.questionId;
    if (!id) return;
    setMarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const onSubmit = async () => {
    if (!test) return;
    setSubmitting(true);
    const res = await api.submitTest({ testId: test.testId, submittedAnswers: answers });
    window.location.href = `/result/${res.resultId}`;
  };

  const q = useMemo(() => (test ? test.questions[currentIdx] : null), [test, currentIdx]);
  const total = test?.questions?.length || 0;

  return (
    <section>
      {!test ? (
        <p>Loading test...</p>
      ) : (
        <div>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0 }}>{test.title}</h1>
            <Timer seconds={remaining} />
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16, marginTop: 16 }}>
            <div>
              <Question
                question={q}
                index={currentIdx}
                selected={answers[q?.questionId]}
                onSelect={(idx) => onAnswer(q.questionId, idx)}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' }}>
                <button onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))} disabled={currentIdx === 0}>Previous</button>
                <button onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))} disabled={currentIdx === total - 1}>Next</button>
                <button onClick={toggleMark}>
                  {marked[q?.questionId] ? 'Unmark' : 'Mark for review'}
                </button>
                <span style={{ flex: 1 }} />
                <button onClick={onSubmit} disabled={submitting}>Submit Test</button>
              </div>
            </div>

            <div>
              <QuestionPalette
                total={total}
                current={currentIdx}
                answeredMap={answers}
                markedMap={marked}
                questions={test.questions}
                onJump={(idx) => setCurrentIdx(idx)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Timer({ seconds }) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div style={{ border: '1px solid #ddd', padding: '6px 10px', borderRadius: 6, fontVariantNumeric: 'tabular-nums' }}>
      {pad(mins)}:{pad(secs)}
    </div>
  );
}

function Question({ question, index, selected, onSelect }) {
  if (!question) return null;
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <h2 style={{ marginTop: 0 }}>Question {index + 1}</h2>
      <p>{question.questionText}</p>
      <div style={{ display: 'grid', gap: 8 }}>
        {question.options.map((opt, i) => (
          <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="radio"
              name={`q-${question.questionId}`}
              checked={selected === i}
              onChange={() => onSelect(i)}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function QuestionPalette({ total, current, answeredMap, markedMap, questions, onJump }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Questions</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
        {Array.from({ length: total }).map((_, idx) => {
          const qid = questions[idx].questionId;
          const answered = answeredMap[qid] !== undefined;
          const isCurrent = idx === current;
          const isMarked = !!markedMap[qid];
          let background = '#fff';
          let color = '#111';
          if (isCurrent) { background = '#111'; color = '#fff'; }
          else if (isMarked) { background = '#fff7cc'; }
          else if (answered) { background = '#e6ffe6'; }
          return (
            <button
              key={idx}
              onClick={() => onJump(idx)}
              style={{
                padding: '6px 0',
                borderRadius: 6,
                border: '1px solid #ddd',
                background,
                color,
              }}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
