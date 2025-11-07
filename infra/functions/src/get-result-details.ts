import type { APIGatewayProxyHandler } from "aws-lambda";
import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import type { ResultItem } from "./types";
import { getUserIdFromAuthorizer } from "./shared/auth";

const RESULTS_TABLE = process.env.RESULTS_TABLE_NAME as string;

if (!RESULTS_TABLE) {
  throw new Error("Missing RESULTS_TABLE_NAME environment variable");
}

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const userId = getUserIdFromAuthorizer(event);
    if (!userId) {
      return errorResponse(401, "Unauthorized");
    }

    const resultId = event.pathParameters?.resultId;
    if (!resultId) {
      return errorResponse(400, "Missing resultId parameter");
    }

    const result = await documentClient.send(
      new GetCommand({
        TableName: RESULTS_TABLE,
        Key: { resultId },
      }),
    );

    if (!result.Item) {
      return errorResponse(404, "Result not found");
    }

    const item = result.Item as ResultItem;

    if (item.userId !== userId) {
      return errorResponse(403, "Forbidden");
    }

    const breakdown = (item.questionBreakdown ?? []).map((question) => ({
      ...question,
      isCorrect: question.selectedAnswerIndex === question.correctAnswerIndex,
    }));

    const { questionBreakdown, ...rest } = item;

    return jsonResponse(200, {
      ...rest,
      answers: breakdown,
    });
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
