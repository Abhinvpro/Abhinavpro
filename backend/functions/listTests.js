// Lambda: listTests - returns list of test summaries
import fs from 'fs';
import path from 'path';

export const handler = async () => {
  const file = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data', 'tests.json');
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const items = data.tests.map((t) => ({
    testId: t.testId,
    title: t.title,
    durationInMinutes: t.durationInMinutes,
    numQuestions: t.questions.length,
  }));
  return { statusCode: 200, body: JSON.stringify(items) };
};
