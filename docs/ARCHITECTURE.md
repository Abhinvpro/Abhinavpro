Architecture and Implementation Plan

1. Front-End (Next.js App Router)
- Location: apps/web
- Key Routes (MVP):
  - / (landing)
  - /login (login form)
  - /signup (registration form)
  - /dashboard (protected – requires auth, mock-protected in scaffold)
  - /test/[testId] (test-taking UI with timer)
  - /result/[resultId] (detailed results)
  - /profile (user profile basics)
- Components are grouped by feature: common (Navbar, Footer), dashboard, test, result. A simple AuthContext provides mock authentication and guards protected pages.
- lib/api.js abstracts API calls. In mock mode, it returns data from backend/data/tests.json and computes scores locally. In production, it calls API Gateway endpoints with an Authorization header (JWT from Cognito via Amplify).

2. Backend (Serverless on AWS)
- Location: backend/functions for Lambda handlers
- Endpoints (via API Gateway):
  - GET /users/me -> getUserProfile
  - GET /tests -> listTests
  - GET /tests/{testId} -> getTestDetails
  - POST /results -> submitTest
  - GET /results/{resultId} -> getResultDetails
  - GET /results/user/{userId} -> listUserResults
- Handlers are written in Node.js (runtime 20.x). In this scaffold, they use filesystem-based mock data. Replace these reads with DynamoDB operations when connecting to AWS.

3. Data Model (DynamoDB)
- Users table: PK userId (Cognito sub), attributes: email, name, createdAt
- Tests table: PK testId, attributes: title, durationInMinutes, questions[] { questionId, questionText, options[], correctAnswerIndex, explanation }
- Results table: PK resultId, attributes: userId, testId, score, totalMarks, submittedAnswers, createdAt
- GSI: UserResultsIndex (PK userId, SK createdAt) for efficient per-user results lookup

4. Infrastructure as Code (AWS CDK)
- Location: infrastructure/cdk
- Stack defines: Cognito User Pool, API Gateway with Cognito Authorizer, DynamoDB tables, Lambdas, and IAM roles with least privilege.
- The stack wires API routes to Lambda handlers.
- Deployment flow: `cdk bootstrap` (first time), then `cdk deploy`.

5. Security
- Cognito JWTs required on all protected endpoints. API Gateway Cognito Authorizer validates tokens. The userId (sub) is provided to the Lambda via the request context.
- In mock mode, the AuthContext simulates a logged-in user; do not use in production.

6. Local Mock Mode vs. Production
- Mock mode enables UX development without AWS credentials. The front-end works entirely from local JSON and in-memory state.
- Production swaps lib/auth.js to use Amplify and lib/api.js to call the API Gateway. The CDK stack provisions all required AWS resources.

7. Extensibility
- The folder structure isolates concerns and makes it easy to grow the platform: add more tests, richer analytics, and instructor/admin workflows.
