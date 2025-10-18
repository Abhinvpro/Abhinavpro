// Lambda: getResultDetails - In production reads from DynamoDB; mock returns not implemented
export const handler = async (event) => {
  const resultId = event?.pathParameters?.resultId;
  // In production: fetch from DynamoDB by resultId
  // Here: this would be a no-op since mock results are stored client-side
  return { statusCode: 200, body: JSON.stringify({ resultId, score: 0, totalMarks: 0, breakdown: [] }) };
};
