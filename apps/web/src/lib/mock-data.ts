import { type InternalTest } from "@/lib/types";

export const TEST_CATALOG: InternalTest[] = [
  {
    testId: "aws-cloud-fundamentals",
    title: "AWS Cloud Foundations",
    description:
      "Assess core AWS services, security, and cost-optimization strategies for cloud fluency.",
    durationInMinutes: 30,
    questions: [
      {
        questionId: "q1",
        questionText:
          "Which AWS service should you use to reliably run code without provisioning or managing servers?",
        options: [
          "Amazon EC2",
          "AWS Lambda",
          "Amazon RDS",
          "AWS Fargate",
        ],
        correctAnswerIndex: 1,
        solution:
          "AWS Lambda is a fully managed serverless compute service that lets you run code without provisioning or managing servers.",
      },
      {
        questionId: "q2",
        questionText:
          "A startup needs to store application logs for 7 years at the lowest possible cost while keeping them accessible. Which storage class is the best fit?",
        options: [
          "Amazon S3 Standard",
          "Amazon S3 Glacier Deep Archive",
          "Amazon Elastic File System",
          "Amazon S3 Intelligent-Tiering",
        ],
        correctAnswerIndex: 1,
        solution:
          "S3 Glacier Deep Archive offers the lowest-cost object storage for long-term retention of data that is rarely accessed.",
      },
      {
        questionId: "q3",
        questionText:
          "What is the primary benefit of using Amazon CloudFront alongside an S3-hosted website?",
        options: [
          "Accelerated global content delivery and caching",
          "Automated database scaling",
          "Real-time log analytics",
          "Automatic website theme updates",
        ],
        correctAnswerIndex: 0,
        solution:
          "CloudFront is a global content delivery network that caches content at edge locations, reducing latency for end users.",
      },
      {
        questionId: "q4",
        questionText:
          "Which service helps you create isolated network segments within AWS using virtual private clouds?",
        options: [
          "Amazon Route 53",
          "AWS Direct Connect",
          "Amazon VPC",
          "AWS Transit Gateway",
        ],
        correctAnswerIndex: 2,
        solution:
          "Amazon Virtual Private Cloud (VPC) lets you provision a logically isolated section of the AWS Cloud for your resources.",
      },
      {
        questionId: "q5",
        questionText:
          "What AWS tool provides a best-practice checklist across cost, reliability, security, and performance pillars?",
        options: [
          "AWS Trusted Advisor",
          "AWS CloudTrail",
          "AWS Control Tower",
          "Amazon Inspector",
        ],
        correctAnswerIndex: 0,
        solution:
          "Trusted Advisor offers real-time guidance to help you follow AWS best practices across multiple operational pillars.",
      },
    ],
  },
  {
    testId: "frontend-performance-pro",
    title: "Frontend Performance Essentials",
    description:
      "Evaluate knowledge of performance-first UI engineering, React optimization, and web vitals.",
    durationInMinutes: 25,
    questions: [
      {
        questionId: "q1",
        questionText:
          "What is the primary benefit of using React Server Components within Next.js?",
        options: [
          "They eliminate the need for routing",
          "They offload rendering work to the server, reducing bundle sizes",
          "They allow JSX to run inside Web Workers",
          "They automatically memoize every component",
        ],
        correctAnswerIndex: 1,
        solution:
          "Server Components render on the server and stream HTML to the client, keeping client-side bundles lean and fast.",
      },
      {
        questionId: "q2",
        questionText:
          "Which technique most directly improves the Largest Contentful Paint (LCP) metric?",
        options: [
          "Inlining all JavaScript files",
          "Serving hero images in modern formats with proper sizing",
          "Removing HTTP/2",
          "Using synchronous scripts in the document head",
        ],
        correctAnswerIndex: 1,
        solution:
          "Optimizing above-the-fold media with responsive sizing and modern formats improves how quickly the largest visual element renders.",
      },
      {
        questionId: "q3",
        questionText:
          "In a React application, which hook or API is ideal for memoizing expensive calculations that depend on stable inputs?",
        options: ["useState", "useEffect", "useMemo", "useRef"],
        correctAnswerIndex: 2,
        solution:
          "useMemo caches the result of a computation until one of its dependencies changes, avoiding repeated expensive work.",
      },
      {
        questionId: "q4",
        questionText:
          "How does a CDN help improve Core Web Vitals for global users?",
        options: [
          "By bundling JavaScript",
          "By shortening TLS certificates",
          "By caching static assets closer to the user to reduce latency",
          "By forcing Service Worker updates",
        ],
        correctAnswerIndex: 2,
        solution:
          "Content delivery networks reduce the physical distance between users and assets, lowering latency and improving paint metrics.",
      },
      {
        questionId: "q5",
        questionText:
          "Which browser API should you use to track when an element enters the viewport without constantly polling scroll positions?",
        options: [
          "Intersection Observer",
          "Mutation Observer",
          "Resize Observer",
          "Media Query List",
        ],
        correctAnswerIndex: 0,
        solution:
          "Intersection Observer efficiently notifies your code when elements intersect with the viewport, enabling lazy loading strategies.",
      },
    ],
  },
];
