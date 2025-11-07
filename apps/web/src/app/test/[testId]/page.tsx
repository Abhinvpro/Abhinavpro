import { AuthGuard } from "@/components/common/auth-guard";
import { TestRunner } from "./test-runner";

interface TestPageProps {
  params: { testId: string };
}

export default function TestPage({ params }: TestPageProps) {
  return (
    <AuthGuard>
      <TestRunner testId={params.testId} />
    </AuthGuard>
  );
}
