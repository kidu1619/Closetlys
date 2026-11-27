import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  const [serverSummary, setServerSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    axiosClient
      .get('/users/dashboard')
      .then((res) => {
        if (active) setServerSummary(res.data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Could not load dashboard status.');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page-container">
      <section className="hero-banner">
        <div>
          <span className="eyebrow">Authenticated Workspace</span>
          <h1>Hello, {user.name}</h1>
          <p className="muted">
            Signed in as <strong>{user.email}</strong> ({user.role} account).
          </p>
        </div>
        <span className="status-chip status-active">Status: {user.status}</span>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {serverSummary && (
        <div className="alert alert-success">
          Backend protected route verified: {serverSummary.message}
        </div>
      )}

      <section className="card-grid" aria-label="Dashboard overview">
        <article className="info-card">
          <h3>My Wardrobe</h3>
          <p>Upload, categorize, filter, and organize your clothing items (Phase 4).</p>
          <span className="pill">0 items</span>
        </article>

        <article className="info-card">
          <h3>Outfit Creator</h3>
          <p>Mix and match tops, bottoms, outerwear, shoes, and accessories (Phase 5).</p>
          <span className="pill">0 outfits</span>
        </article>

        <article className="info-card">
          <h3>Outfit Calendar</h3>
          <p>Schedule daily, weekly, and monthly looks for upcoming events (Phase 6).</p>
          <span className="pill">0 scheduled</span>
        </article>

        <article className="info-card">
          <h3>Smart Recommendations</h3>
          <p>Weather-aware and occasion-scored outfit suggestions (Phase 7).</p>
          <span className="pill">Upcoming</span>
        </article>
      </section>
    </main>
  );
}
