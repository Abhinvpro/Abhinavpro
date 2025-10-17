import { randomUUID } from "node:crypto";
import type { APIGatewayProxyHandler } from "aws-lambda";
import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import { getUserIdFromAuthorizer } from "./shared/auth";
import { parseJsonBody } from "./shared/parse";
import type { ResultItem, TestItem } from "./types";

const TESTS_TABLE = process.env.TESTS_TABLE_NAME as string;
const RESULTS_TABLE = process.env.RESULTS_TABLE_NAME as string;

if (!TESTS_TABLE || !RESULTS_TABLE) {
  throw new Error("Missing required environment variables");
}

type SubmitPayload = {
  testId?: string;
  answers?: Record<string, number | null>;
};

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const userId = getUserIdFromAuthorizer(event);
    if (!userId) {
      return errorResponse(401, "Unauthorized");
    }

    const payload = parseJsonBody<SubmitPayload>(event);
    if (
      !payload ||
      !payload.testId ||
      typeof payload.answers !== "object" ||
      Array.isArray(payload.answers)
    ) {
      return errorResponse(400, "Missing testId or answers in request body");
    }

    const testResponse = await documentClient.send(
      new GetCommand({
        TableName: TESTS_TABLE,
        Key: { testId: payload.testId },
      }),
    );

    if (!testResponse.Item) {
      return errorResponse(404, "Test not found");
    }

    const test = testResponse.Item as TestItem;

    const breakdown = test.questions.map((question) => {
      const rawAnswer = payload.answers?.[question.questionId];
      const selectedAnswerIndex =
        typeof rawAnswer === "number" ? rawAnswer : null;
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

    const correctAnswers = breakdown.filter((entry) => entry.isCorrect).length;
    const unanswered = breakdown.filter(
      (entry) => entry.selectedAnswerIndex === null,
    ).length;
    const incorrectAnswers = breakdown.length - correctAnswers - unanswered;
    const totalMarks = breakdown.length;
    const score = correctAnswers;
    const percentage = totalMarks
      ? Math.round((score / totalMarks) * 1000) / 10
      : 0;

    const result: ResultItem = {
      resultId: randomUUID(),
      userId,
      testId: test.testId,
      testTitle: test.title,
      score,
      totalMarks,
      percentage,
      correctAnswers,
      incorrectAnswers,
      unanswered,
      submittedAnswers: payload.answers,
      createdAt: new Date().toISOString(),
      questionBreakdown: breakdown.map(
        ({ isCorrect, ...rest }) => rest,
      ),
    };

    await documentClient.send(
      new PutCommand({
        TableName: RESULTS_TABLE,
        Item: result,
      }),
    );

    return jsonResponse(201, {
      resultId: result.resultId,
      score: result.score,
      totalMarks: result.totalMarks,
      percentage: result.percentage,
    });
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
