import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <main className="page-center">
      <section className="auth-card">
        <span className="eyebrow">403 — Access Denied</span>
        <h2>Permission required</h2>
        <p className="muted">
          Your account does not have permission to view this page.
        </p>
        <Link to="/dashboard" className="btn btn-primary btn-full">
          Return to Dashboard
        </Link>
      </section>
    </main>
  );
}
