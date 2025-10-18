export default function Footer() {
  return (
    <footer style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #eee', color: '#666' }}>
      <small>© {new Date().getFullYear()} Online Testing Platform</small>
    </footer>
  );
}
