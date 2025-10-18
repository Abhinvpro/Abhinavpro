// Centralized API client. In mock mode, it returns data from local JSON and computes scores.

const MOCK_MODE = true; // flip to false when wiring a real API
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'https://api.example.com';

export const api = {
  async listTests() {
    if (MOCK_MODE) {
      const data = await import("../../backend/data/tests.json");
      return data.default.tests.map((t) => ({
        testId: t.testId,
        title: t.title,
        durationInMinutes: t.durationInMinutes,
        numQuestions: t.questions.length,
      }));
    }
    const res = await fetch(`${API_BASE}/tests`, { credentials: 'include' });
    return res.json();
  },

  async getTestDetails(testId) {
    if (MOCK_MODE) {
      const data = await import("../../backend/data/tests.json");
      const t = data.default.tests.find((t) => t.testId === testId);
      if (!t) throw new Error('Test not found');
      // Exclude correct answers in test detail (only Lambda submit sees them)
      return {
        testId: t.testId,
        title: t.title,
        durationInMinutes: t.durationInMinutes,
        questions: t.questions.map(({ correctAnswerIndex, ...rest }) => rest),
      };
    }
    const res = await fetch(`${API_BASE}/tests/${testId}`);
    return res.json();
  },

  async submitTest({ testId, submittedAnswers }) {
    if (MOCK_MODE) {
      const { default: data } = await import("../../backend/data/tests.json");
      const t = data.tests.find((x) => x.testId === testId);
      if (!t) throw new Error('Test not found');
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
          explanation: q.explanation || '',
        };
      });
      const resultId = `r_${Math.random().toString(36).slice(2)}`;
      // Persist mock result to a temp area in session
      if (typeof sessionStorage !== 'undefined') {
        const createdAt = new Date().toISOString();
        const totalMarks = t.questions.length;
        const result = { resultId, testId, score, totalMarks, breakdown, createdAt };
        sessionStorage.setItem(resultId, JSON.stringify(result));
        // Append to results index for dashboard history
        const listKey = 'otp_results';
        const raw = sessionStorage.getItem(listKey);
        const arr = raw ? JSON.parse(raw) : [];
        arr.unshift({ resultId, testId, score, totalMarks, createdAt });
        sessionStorage.setItem(listKey, JSON.stringify(arr));
      }
      return { resultId };
    }
    const res = await fetch(`${API_BASE}/results`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ testId, submittedAnswers })
    });
    return res.json();
  },

  async getResultDetails(resultId) {
    if (MOCK_MODE) {
      if (typeof sessionStorage !== 'undefined') {
        const raw = sessionStorage.getItem(resultId);
        if (raw) return JSON.parse(raw);
      }
      // not found; return empty stub
      return { score: 0, totalMarks: 0, breakdown: [] };
    }
    const res = await fetch(`${API_BASE}/results/${resultId}`);
    return res.json();
  },

  async listUserResults(userId) {
    if (MOCK_MODE) {
      if (typeof sessionStorage !== 'undefined') {
        const raw = sessionStorage.getItem('otp_results');
        return raw ? JSON.parse(raw) : [];
      }
      return [];
    }
    const res = await fetch(`${API_BASE}/results/user/${encodeURIComponent(userId)}`);
    return res.json();
  },

  async getUserProfile() {
    if (MOCK_MODE) {
      return { userId: 'mock', email: 'mock@example.com', name: 'Mock User' };
    }
    const res = await fetch(`${API_BASE}/users/me`);
    return res.json();
  }
};
