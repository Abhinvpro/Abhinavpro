export interface QuestionItem {
  questionId: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  solution?: string;
}

export interface TestItem {
  testId: string;
  title: string;
  description?: string;
  durationInMinutes: number;
  questions: QuestionItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ResultItem {
  resultId: string;
  userId: string;
  testId: string;
  testTitle: string;
  score: number;
  totalMarks: number;
  percentage: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  submittedAnswers: Record<string, number | null>;
  createdAt: string;
  questionBreakdown?: Array<{
    questionId: string;
    questionText: string;
    options: string[];
    correctAnswerIndex: number;
    selectedAnswerIndex: number | null;
    solution?: string;
  }>;
}

export interface UserItem {
  userId: string;
  email: string;
  name: string;
  createdAt: string;
}
