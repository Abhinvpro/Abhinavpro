# Nimbus Testing Platform

A modern, serverless online testing platform MVP. The project pairs a Next.js App Router front-end with an AWS CDK infrastructure-as-code layer that provisions Cognito authentication, API Gateway, Lambda functions, and DynamoDB data stores.

## Project structure

```
.
├── apps
│   └── web           # Next.js 15 front-end (App Router + Tailwind CSS)
└── infra
    └── cdk           # AWS CDK (TypeScript) infrastructure stack & Lambda code
```

## Front-end (Next.js)

- App Router with pages for landing, authentication, dashboard, test runner, results, and profile.
- Local mock APIs that simulate Cognito-authenticated flows and timed assessments.
- Tailwind CSS (v4) design system with reusable UI primitives.
- Client-side auth provider with local persistence for the MVP experience.

## Infrastructure (AWS CDK)

- Cognito User Pool and App Client for secure authentication.
- DynamoDB tables for users, tests, and results (with a GSI for user history).
- Lambda functions for each domain action (list tests, submit, fetch results, etc.).
- API Gateway REST API secured by a Cognito authorizer plus CORS defaults.

## Getting started

```bash
# Install dependencies inside each workspace
cd apps/web && npm install
cd ../../infra/cdk && npm install

# Run the Next.js development server
npm run dev --workspace web

# Synthesize the CDK stack
npm run build --workspace cdk
npm run cdk -- synth
```

> The mock front-end APIs run entirely in the browser for the MVP. When the backend is deployed, replace the mock implementations in `apps/web/src/lib/api.ts` with real API Gateway calls.

## Deployment

- **Front-end**: Deploy the Next.js app to Vercel or another platform supporting Next.js 15 App Router.
- **Backend**: Deploy the CDK stack via `cdk deploy` (ensure AWS credentials are configured and Bootstrap has been run in the target account).

## License

Distributed for internal planning and implementation exercises.
