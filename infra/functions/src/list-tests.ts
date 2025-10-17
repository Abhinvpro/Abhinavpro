import type { APIGatewayProxyHandler } from "aws-lambda";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { jsonResponse, handleUnexpectedError } from "./shared/http";
import type { TestItem } from "./types";

const TESTS_TABLE = process.env.TESTS_TABLE_NAME as string;

if (!TESTS_TABLE) {
  throw new Error("Missing TESTS_TABLE_NAME environment variable");
}

export const handler: APIGatewayProxyHandler = async () => {
  try {
    const result = await documentClient.send(
      new ScanCommand({
        TableName: TESTS_TABLE,
      }),
    );

    const items = (result.Items ?? []) as TestItem[];

    const response = items.map((item) => ({
      testId: item.testId,
      title: item.title,
      description: item.description,
      durationInMinutes: item.durationInMinutes,
      questionCount: item.questions?.length ?? 0,
    }));

    return jsonResponse(200, response);
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
