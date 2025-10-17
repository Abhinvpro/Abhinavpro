import type { APIGatewayProxyHandler } from "aws-lambda";
import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import type { TestItem } from "./types";

const TESTS_TABLE = process.env.TESTS_TABLE_NAME as string;

if (!TESTS_TABLE) {
  throw new Error("Missing TESTS_TABLE_NAME environment variable");
}

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const testId = event.pathParameters?.testId;
    if (!testId) {
      return errorResponse(400, "Missing testId parameter");
    }

    const result = await documentClient.send(
      new GetCommand({
        TableName: TESTS_TABLE,
        Key: { testId },
      }),
    );

    if (!result.Item) {
      return errorResponse(404, "Test not found");
    }

    const item = result.Item as TestItem;

    return jsonResponse(200, {
      testId: item.testId,
      title: item.title,
      description: item.description,
      durationInMinutes: item.durationInMinutes,
      questions: item.questions.map((question) => ({
        questionId: question.questionId,
        questionText: question.questionText,
        options: question.options,
        solution: question.solution,
      })),
    });
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
