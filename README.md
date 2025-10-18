High-Performance, Serverless Online Testing Platform (MVP)

Overview
- Goal: A fast, scalable online testing platform for students to take timed tests and review results immediately.
- Architecture: Serverless backend on AWS + modern Next.js front-end (App Router). This repository contains an MVP scaffold that you can run locally in mock mode and deploy to AWS when you are ready to connect to real services.

Monorepo Structure
- apps/web: Next.js App Router front-end (scaffolded, client-first, mock-capable)
- backend/functions: AWS Lambda function handlers (Node.js) for API endpoints
- backend/data: Sample data used in mock mode (tests and in-memory results)
- infrastructure/cdk: AWS CDK TypeScript stack definitions (Cognito, API Gateway, Lambda, DynamoDB)
- docs: Architecture and implementation notes

MVP Features in this scaffold
- Authentication (mock mode): Signup, Login, Logout flows with a lightweight context. Swap to Cognito via Amplify in production.
- Dashboard: Lists available tests and a placeholder for past results.
- Test-Taking Interface: Multiple-choice questions, question navigation, timer, and submit.
- Results Page: Score summary with per-question review (user answer vs. correct answer, plus explanation field).

How to use locally (Mock Mode)
- No dependencies are required to read or explore the code. The front-end is scaffolded using plain JavaScript React/Next.js patterns without installing packages.
- Real execution requires setting up a Next.js project environment. You can copy apps/web into a new Next.js project and replace lib/api.js to point to a real API.
- Mock data lives in backend/data/tests.json. The front-end lib/api.js can operate purely in mock mode, simulating API responses.

Deploying the real backend (later)
- infrastructure/cdk contains a TypeScript CDK stack that defines Cognito, API Gateway, DynamoDB (Users, Tests, Results with a GSI), and Lambda functions for: listTests, getTestDetails, submitTest, getResultDetails, listUserResults, and getUserProfile.
- You will need to install AWS CDK, bootstrap your account, and run `cdk deploy` once you finish wiring handlers and IAM policies. See docs/ARCHITECTURE.md for details.

Notes
- This scaffold prioritizes clarity, separation of concerns, and a smooth path from mock to production. It adheres to the project plan while keeping the local experience lightweight.
- You can adjust folder names and implementations as needed, as long as you preserve the MVP feature set.
