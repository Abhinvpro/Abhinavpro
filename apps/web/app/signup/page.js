"use client";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup({ email, name, password });
      setMessage("Account created! You can now login.");
      window.location.href = "/login";
    } catch (err) {
      setMessage(err?.message || "Error signing up");
    }
  };

  return (
    <section>
      <h1>Signup</h1>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 400 }}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required type="text" />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" />
        </label>
        <button type="submit">Create Account</button>
      </form>
      {message && <p style={{ color: '#555' }}>{message}</p>}
      <p><a href="/login">Already have an account? Login</a></p>
    </section>
  );
}
