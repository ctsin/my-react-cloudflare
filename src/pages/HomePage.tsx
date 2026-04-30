import { useState } from "react";
import { Link } from "react-router-dom";

export function HomePage() {
  const [apiName, setApiName] = useState("not loaded");
  const [isLoading, setIsLoading] = useState(false);

  async function loadApiName() {
    setIsLoading(true);

    try {
      const response = await fetch("/api/");
      const data = (await response.json()) as { name: string };
      setApiName(data.name);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="page">
      <div className="hero-panel">
        <p className="eyebrow">Northstar Commerce</p>
        <h1>Public site on top, business routes underneath.</h1>
        <p className="lead">
          This version uses a more realistic route structure: a landing page, login,
          dashboard, order list, and order detail pages. Cloudflare still boots the
          React app first for unknown asset paths, so deep business URLs can reload.
        </p>
        <div className="actions">
          <button
            className="primary-button"
            onClick={loadApiName}
            disabled={isLoading}
          >
            {isLoading ? "Loading API..." : `Call /api -> ${apiName}`}
          </button>
          <Link className="secondary-link" to="/dashboard">
            Open dashboard
          </Link>
          <Link className="secondary-link" to="/orders/SO-1048">
            Open order detail
          </Link>
        </div>
      </div>

      <div className="info-grid">
        <article className="info-card">
          <h2>Public and app routes together</h2>
          <p>
            Refreshing <code>/dashboard</code> or <code>/orders/SO-1048</code> should
            not hit a static 404 first. Cloudflare serves the SPA entry, then React
            Router resolves the page in the browser.
          </p>
        </article>
        <article className="info-card">
          <h2>Route separation</h2>
          <p>
            Keep API handlers under <code>/api/*</code>. Let page URLs stay on
            the frontend side so browser routing and worker APIs do not
            conflict.
          </p>
        </article>
      </div>
    </section>
  );
}
