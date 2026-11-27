import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [adminData, setAdminData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    axiosClient
      .get('/admin/dashboard')
      .then((res) => {
        if (active) setAdminData(res.data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Administrator access check failed.');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page-container">
      <section className="hero-banner">
        <div>
          <span className="eyebrow">Administrator Console</span>
          <h1>Platform Administration</h1>
          <p className="muted">
            Role-protected view for <strong>{user.email}</strong>.
          </p>
        </div>
        <span className="role-badge role-admin">admin</span>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {adminData && (
        <div className="alert alert-success">
          Backend RBAC verified: {adminData.message}
        </div>
      )}

      <section className="card-grid" aria-label="Administrator modules">
        <article className="info-card">
          <h3>User Management</h3>
          <p>View registered accounts, inspect status, and activate or deactivate users.</p>
        </article>
        <article className="info-card">
          <h3>Clothing Categories</h3>
          <p>Maintain standard wardrobe categories across the platform.</p>
        </article>
        <article className="info-card">
          <h3>Subscriptions &amp; Payments</h3>
          <p>Audit Free, Monthly Premium, and Yearly Premium plans and Chapa transactions.</p>
        </article>
      </section>
    </main>
  );
}
