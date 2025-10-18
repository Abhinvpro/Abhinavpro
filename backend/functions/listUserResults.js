// Lambda: listUserResults - In production queries DynamoDB GSI by userId
export const handler = async (event) => {
  const userId = event?.pathParameters?.userId;
  // In production: query Results table GSI
  return { statusCode: 200, body: JSON.stringify({ userId, results: [] }) };
};
