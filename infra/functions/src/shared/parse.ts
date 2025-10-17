import type { APIGatewayProxyEvent } from "aws-lambda";

export function parseJsonBody<T>(event: APIGatewayProxyEvent): T | null {
  if (!event.body) {
    return null;
  }

  try {
    const payload = event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf-8")
      : event.body;
    return JSON.parse(payload) as T;
  } catch (error) {
    console.error("Failed to parse request body", error);
    throw new Error("Invalid request body");
  }
}
