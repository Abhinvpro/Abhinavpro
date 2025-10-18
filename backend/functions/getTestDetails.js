// Lambda: getTestDetails - returns full test data excluding correct answers
import fs from 'fs';
import path from 'path';

export const handler = async (event) => {
  const testId = event?.pathParameters?.testId;
  const file = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data', 'tests.json');
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const t = data.tests.find((x) => x.testId === testId);
  if (!t) return { statusCode: 404, body: 'Not found' };
  const payload = {
    testId: t.testId,
    title: t.title,
    durationInMinutes: t.durationInMinutes,
    questions: t.questions.map(({ correctAnswerIndex, ...rest }) => rest),
  };
  return { statusCode: 200, body: JSON.stringify(payload) };
};
