import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-section" style={{ textAlign: 'center' }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">Page Not Found</h1>
        <p className="page-lead" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          The page you are looking for does not exist.
        </p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
