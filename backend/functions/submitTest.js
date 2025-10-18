// Lambda: submitTest - calculates score and stores result
import fs from 'fs';
import path from 'path';

export const handler = async (event) => {
  const body = JSON.parse(event?.body || '{}');
  const { testId, submittedAnswers } = body;
  // userId would come from Cognito authorizer in production (requestContext.authorizer.claims.sub)
  const file = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data', 'tests.json');
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const t = data.tests.find((x) => x.testId === testId);
  if (!t) return { statusCode: 404, body: 'Test not found' };

  let score = 0;
  const breakdown = t.questions.map((q) => {
    const userIdx = submittedAnswers[q.questionId];
    if (userIdx === q.correctAnswerIndex) score += 1;
    return {
      questionId: q.questionId,
      questionText: q.questionText,
      options: q.options,
      correctAnswerIndex: q.correctAnswerIndex,
      userAnswerIndex: userIdx,
      explanation: q.explanation || ''
    };
  });

  const resultId = `r_${Math.random().toString(36).slice(2)}`;
  const result = {
    resultId,
    userId: 'mock',
    testId,
    score,
    totalMarks: t.questions.length,
    breakdown,
    createdAt: new Date().toISOString(),
  };

  // In production, write to DynamoDB. Here we simply return the resultId.
  return { statusCode: 200, body: JSON.stringify({ resultId }) };
};
