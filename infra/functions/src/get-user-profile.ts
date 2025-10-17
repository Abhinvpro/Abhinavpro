import type { APIGatewayProxyHandler } from "aws-lambda";
import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import { getUserIdFromAuthorizer } from "./shared/auth";
import type { UserItem } from "./types";

const USERS_TABLE = process.env.USERS_TABLE_NAME as string;

if (!USERS_TABLE) {
  throw new Error("Missing USERS_TABLE_NAME environment variable");
}

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const userId = getUserIdFromAuthorizer(event);
    if (!userId) {
      return errorResponse(401, "Unauthorized");
    }

    const result = await documentClient.send(
      new GetCommand({
        TableName: USERS_TABLE,
        Key: { userId },
      }),
    );

    if (!result.Item) {
      return errorResponse(404, "User profile not found");
    }

    return jsonResponse(200, result.Item as UserItem);
  } catch (error) {
    return handleUnexpectedError(error);
  }
};
