import type { APIGatewayProxyEvent } from "aws-lambda";

export function getUserIdFromAuthorizer(event: APIGatewayProxyEvent): string | null {
  const claims = (event.requestContext.authorizer as
    | { claims?: Record<string, string> }
    | undefined)?.claims;

  if (!claims) {
    return null;
  }

  return claims.sub ?? null;
}
