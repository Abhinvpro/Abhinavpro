"use client";
import { useState } from "react";
import { auth } from "../../lib/auth";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const res = await auth.requestPasswordReset(email);
    setMessage(res.message || 'If an account exists, a reset link has been sent.');
  };

  return (
    <section>
      <h1>Password Reset</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 400 }}>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" />
        </label>
        <button type="submit">Send reset link</button>
      </form>
      {message && <p style={{ color: '#555' }}>{message}</p>}
    </section>
  );
}
