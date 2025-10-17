import type { APIGatewayProxyResult } from "aws-lambda";

const baseHeaders = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "*",
};

export function jsonResponse(
  statusCode: number,
  payload: unknown,
): APIGatewayProxyResult {
  return {
    statusCode,
    headers: baseHeaders,
    body: JSON.stringify(payload ?? null),
  };
}

export function errorResponse(
  statusCode: number,
  message: string,
): APIGatewayProxyResult {
  return jsonResponse(statusCode, { message });
}

export function handleUnexpectedError(error: unknown): APIGatewayProxyResult {
  console.error("Unhandled Lambda error", error);
  return errorResponse(500, "Internal server error");
}
