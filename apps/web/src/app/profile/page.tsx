import { AuthGuard } from "@/components/common/auth-guard";
import ProfileClient from "./profile-client";

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileClient />
    </AuthGuard>
  );
}
