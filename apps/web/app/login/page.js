"use client";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
      setMessage("Logged in! Go to Dashboard.");
      window.location.href = "/dashboard";
    } catch (err) {
      setMessage(err?.message || "Error logging in");
    }
  };

  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 400 }}>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" />
        </label>
        <button type="submit">Login</button>
      </form>
      {message && <p style={{ color: '#555' }}>{message}</p>}
      <p><a href="/reset">Forgot password?</a></p>
      <p><a href="/signup">Create an account</a></p>
    </section>
  );
}
