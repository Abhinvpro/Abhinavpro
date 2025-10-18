"use client";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";

export default function DashboardPage() {
  const { user, requireAuth } = useAuth();
  const [tests, setTests] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    requireAuth();
    api.listTests().then(setTests).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    api.listUserResults(user.userId || 'mock').then(setResults);
  }, [user]);

  return (
    <section>
      <h1>Dashboard</h1>
      <p>Welcome {user?.name || user?.email}</p>

      <h2 style={{ marginTop: 16 }}>Available Tests</h2>
      {loading ? (
        <p>Loading tests...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {tests.map((t) => (
            <TestCard key={t.testId} test={t} />
          ))}
        </div>
      )}

      <h2 style={{ marginTop: 24 }}>Past Results</h2>
      {results?.length ? (
        <div style={{ display: 'grid', gap: 8 }}>
          {results.map((r) => (
            <div key={r.resultId} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div><strong>{r.testId}</strong></div>
                <div style={{ color: '#666' }}>{new Date(r.createdAt).toLocaleString()}</div>
              </div>
              <div><strong>{r.score} / {r.totalMarks}</strong></div>
              <a href={`/result/${r.resultId}`} style={{ textDecoration: 'none', padding: '0.4rem 0.6rem', border: '1px solid #111', borderRadius: 6 }}>View</a>
            </div>
          ))}
        </div>
      ) : (
        <p>Results history will appear here after you complete tests.</p>
      )}
    </section>
  );
}

function TestCard({ test }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <h3 style={{ margin: 0 }}>{test.title}</h3>
      <p style={{ margin: '4px 0' }}>Questions: {test.numQuestions}</p>
      <p style={{ margin: '4px 0' }}>Duration: {test.durationInMinutes} minutes</p>
      <a href={`/test/${test.testId}`} style={{ textDecoration: 'none', padding: '0.5rem 0.75rem', background: '#111', color: '#fff', borderRadius: 6, display: 'inline-block', marginTop: 6 }}>Start Test</a>
    </div>
  );
}
