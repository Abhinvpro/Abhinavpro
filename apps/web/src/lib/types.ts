export interface Question {
  questionId: string;
  questionText: string;
  options: string[];
  solution: string;
}

export interface InternalQuestion extends Question {
  correctAnswerIndex: number;
}

export interface TestDetail {
  testId: string;
  title: string;
  description: string;
  durationInMinutes: number;
  questions: Question[];
}

export interface InternalTest extends Omit<TestDetail, "questions"> {
  questions: InternalQuestion[];
}

export interface TestSummary {
  testId: string;
  title: string;
  description: string;
  durationInMinutes: number;
  questionCount: number;
}

export interface ResultBreakdownItem {
  questionId: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  selectedAnswerIndex: number | null;
  solution: string;
  isCorrect: boolean;
}

export interface ResultDetail {
  resultId: string;
  testId: string;
  testTitle: string;
  userId: string;
  score: number;
  totalMarks: number;
  percentage: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  createdAt: string;
  answers: ResultBreakdownItem[];
}

export interface ResultSummary {
  resultId: string;
  testId: string;
  testTitle: string;
  score: number;
  totalMarks: number;
  percentage: number;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
