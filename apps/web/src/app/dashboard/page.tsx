import { AuthGuard } from "@/components/common/auth-guard";
import DashboardClient from "./dashboard-client";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardClient />
    </AuthGuard>
  );
}
