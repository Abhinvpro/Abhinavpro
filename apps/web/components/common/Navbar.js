export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
      <a href="/" style={{ fontWeight: 700 }}>Testing Platform</a>
      <span style={{ flex: 1 }} />
      <a href="/dashboard">Dashboard</a>
      <a href="/profile">Profile</a>
      <a href="/login">Login</a>
      <a href="/signup">Signup</a>
    </nav>
  );
}
