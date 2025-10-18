"use client";
import { useAuth } from "../../context/AuthContext";

export default function ProfilePage() {
  const { user, logout, requireAuth } = useAuth();
  requireAuth();

  return (
    <section>
      <h1>Profile</h1>
      <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
        <p><strong>Name:</strong> {user?.name || '-'}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <button onClick={logout}>Logout</button>
      </div>
    </section>
  );
}
