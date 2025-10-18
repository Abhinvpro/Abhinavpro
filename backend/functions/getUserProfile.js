// Lambda: getUserProfile - returns basic profile from Users table; mock returns minimal
export const handler = async (event) => {
  // In production, userId from Cognito claims
  const userId = event?.requestContext?.authorizer?.claims?.sub || 'mock';
  return { statusCode: 200, body: JSON.stringify({ userId, email: 'mock@example.com', name: 'Mock User' }) };
};
