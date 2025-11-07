import type { APIGatewayProxyHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { documentClient } from "./shared/dynamo-client";
import { errorResponse, handleUnexpectedError, jsonResponse } from "./shared/http";
import { parseJsonBody } from "./shared/parse";
import type { UserItem } from "./types";

const USERS_TABLE = process.env.USERS_TABLE_NAME as string;

if (!USERS_TABLE) {
  throw new Error("Missing USERS_TABLE_NAME environment variable");
}

type CreateUserPayload = {
  userId?: string;
  email?: string;
  name?: string;
};

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const payload = parseJsonBody<CreateUserPayload>(event);
    if (!payload) {
      return errorResponse(400, "Missing request body");
    }

    if (!payload.userId || !payload.email || !payload.name) {
      return errorResponse(400, "userId, email, and name are required");
    }

    const item: UserItem = {
      userId: payload.userId,
      email: payload.email,
      name: payload.name,
      createdAt: new Date().toISOString(),
    };

    await documentClient.send(
      new PutCommand({
        TableName: USERS_TABLE,
        Item: item,
        ConditionExpression: "attribute_not_exists(userId)",
      }),
    );

    return jsonResponse(201, item);
  } catch (error) {
    if ((error as { name?: string }).name === "ConditionalCheckFailedException") {
      return errorResponse(409, "User already exists");
    }

    return handleUnexpectedError(error);
  }
};
