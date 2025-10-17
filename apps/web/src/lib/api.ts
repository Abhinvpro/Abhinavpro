import { TEST_CATALOG } from "@/lib/mock-data";
import {
  type ResultDetail,
  type ResultSummary,
  type TestDetail,
  type TestSummary,
  type InternalTest,
} from "@/lib/types";
import {
  calculatePercentage,
  delay,
  formatDuration,
  generateId,
} from "@/lib/utils";

type AnswerRecord = Record<string, number | null>;

type StoredResult = ResultDetail;

const RESULT_STORAGE_KEY = "nimbus.testing.results";

function getInternalTest(testId: string): InternalTest | undefined {
  return TEST_CATALOG.find((test) => test.testId === testId);
}

function sanitizeTest(test: InternalTest): TestDetail {
  return {
    testId: test.testId,
    title: test.title,
    description: test.description,
    durationInMinutes: test.durationInMinutes,
    questions: test.questions.map(({ correctAnswerIndex, ...rest }) => rest),
  };
}

function summarizeTest(test: InternalTest): TestSummary {
  return {
    testId: test.testId,
    title: test.title,
    description: test.description,
    durationInMinutes: test.durationInMinutes,
    questionCount: test.questions.length,
  };
}

function readResults(): StoredResult[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(RESULT_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as StoredResult[];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch (error) {
    console.error("Error reading results from storage", error);
    return [];
  }
}

function writeResults(results: StoredResult[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(results));
}

export async function listTests(): Promise<TestSummary[]> {
  await delay(180);
  return TEST_CATALOG.map(summarizeTest);
}

export async function getTestDetail(testId: string): Promise<TestDetail | null> {
  await delay(150);
  const record = getInternalTest(testId);
  return record ? sanitizeTest(record) : null;
}

export async function submitTest(options: {
  testId: string;
  userId: string;
  answers: AnswerRecord;
}): Promise<ResultDetail> {
  if (typeof window === "undefined") {
    throw new Error("submitTest is only available in the browser");
  }

  const { testId, userId, answers } = options;
  const catalogEntry = getInternalTest(testId);

  if (!catalogEntry) {
    throw new Error("Test not found");
  }

  await delay(250);

  const breakdown = catalogEntry.questions.map((question) => {
    const selectedAnswerIndex = answers[question.questionId] ?? null;
    const isCorrect = selectedAnswerIndex === question.correctAnswerIndex;

    return {
      questionId: question.questionId,
      questionText: question.questionText,
      options: question.options,
      correctAnswerIndex: question.correctAnswerIndex,
      selectedAnswerIndex,
      solution: question.solution,
      isCorrect,
    };
  });

  const correctAnswers = breakdown.filter((item) => item.isCorrect).length;
  const unanswered = breakdown.filter(
    (item) => item.selectedAnswerIndex === null,
  ).length;
  const incorrectAnswers = breakdown.length - correctAnswers - unanswered;
  const totalMarks = breakdown.length;
  const score = correctAnswers;
  const percentage = calculatePercentage(score, totalMarks);

  const result: ResultDetail = {
    resultId: generateId("result"),
    testId,
    testTitle: catalogEntry.title,
    userId,
    score,
    totalMarks,
    percentage,
    correctAnswers,
    incorrectAnswers,
    unanswered,
    createdAt: new Date().toISOString(),
    answers: breakdown,
  };

  const existing = readResults();
  existing.push(result);
  writeResults(existing);

  return result;
}

export async function listUserResults(userId: string): Promise<ResultSummary[]> {
  if (typeof window === "undefined") {
    return [];
  }

  await delay(120);
  const results = readResults().filter((item) => item.userId === userId);
  return results
    .sort(
      (first, second) =>
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime(),
    )
    .map((item) => ({
      resultId: item.resultId,
      testId: item.testId,
      testTitle: item.testTitle,
      score: item.score,
      totalMarks: item.totalMarks,
      percentage: item.percentage,
      createdAt: item.createdAt,
    }));
}

export async function getResultDetails(
  resultId: string,
): Promise<ResultDetail | null> {
  if (typeof window === "undefined") {
    return null;
  }

  await delay(120);
  const result = readResults().find((item) => item.resultId === resultId);
  return result ?? null;
}

export function formatTestSummary(summary: TestSummary): string {
  return `${summary.questionCount} questions • ${formatDuration(summary.durationInMinutes)}`;
}
