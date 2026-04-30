import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="page">
      <div className="content-panel not-found-panel">
        <p className="eyebrow">404</p>
        <h1>Route not found</h1>
        <p className="lead">
          The SPA loaded correctly, but there is no matching business route for this URL.
        </p>
        <div className="actions">
          <Link className="primary-link" to="/">
            Return home
          </Link>
          <Link className="secondary-link" to="/orders">
            Browse orders
          </Link>
        </div>
      </div>
    </section>
  );
}
