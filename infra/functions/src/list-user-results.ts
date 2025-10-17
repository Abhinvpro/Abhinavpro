import type { APIGatewayProxyHandler } from "aws-lambda";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import type { ResultItem } from "./types";
import { getUserIdFromAuthorizer } from "./shared/auth";

const RESULTS_TABLE = process.env.RESULTS_TABLE_NAME as string;
const RESULTS_GSI = process.env.RESULTS_TABLE_GSI_NAME as string;

if (!RESULTS_TABLE || !RESULTS_GSI) {
  throw new Error("Missing RESULTS_TABLE_NAME or RESULTS_TABLE_GSI_NAME");
}

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const userId = getUserIdFromAuthorizer(event);
    const requestedUserId = event.pathParameters?.userId;

    if (!userId) {
      return errorResponse(401, "Unauthorized");
    }

    if (!requestedUserId) {
      return errorResponse(400, "Missing userId parameter");
    }

    if (requestedUserId !== userId) {
      return errorResponse(403, "Forbidden");
    }

    const response = await documentClient.send(
      new QueryCommand({
        TableName: RESULTS_TABLE,
        IndexName: RESULTS_GSI,
        KeyConditionExpression: "userId = :userId",
        ExpressionAttributeValues: {
          ":userId": userId,
        },
        ScanIndexForward: false,
      }),
    );

    const items = (response.Items ?? []) as ResultItem[];

    const summaries = items.map((item) => ({
      resultId: item.resultId,
      testId: item.testId,
      testTitle: item.testTitle,
      score: item.score,
      totalMarks: item.totalMarks,
      percentage: item.percentage,
      createdAt: item.createdAt,
    }));

    return jsonResponse(200, summaries);
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
