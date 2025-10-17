import { AuthGuard } from "@/components/common/auth-guard";
import ResultClient from "./result-client";

interface ResultPageProps {
  params: { resultId: string };
}

export default function ResultPage({ params }: ResultPageProps) {
  return (
    <AuthGuard>
      <ResultClient resultId={params.resultId} />
    </AuthGuard>
  );
}
