export default function HomePage() {
  return (
    <section>
      <h1>Welcome to the Online Testing Platform</h1>
      <p>Practice tests, get instant results, and review answers with explanations.</p>
      <div style={{ marginTop: '1rem' }}>
        <a href="/signup" style={{ padding: '0.5rem 1rem', background: '#111', color: '#fff', borderRadius: 6, textDecoration: 'none' }}>Get Started</a>
        <a href="/login" style={{ marginLeft: 12, padding: '0.5rem 1rem', border: '1px solid #111', borderRadius: 6, textDecoration: 'none' }}>Login</a>
      </div>
    </section>
  );
}
