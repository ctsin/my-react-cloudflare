import { Link, useParams } from 'react-router-dom'
import { orders } from '../data/orders.ts'

export function OrderDetailPage() {
  const { orderId } = useParams()
  const order = orders.find((item) => item.id === orderId)

  if (!order) {
    return (
      <section className="page">
        <div className="content-panel not-found-panel">
          <p className="eyebrow">Order</p>
          <h1>Order not found</h1>
          <p className="lead">
            The route matched, but there is no demo order for <code>{orderId}</code>.
          </p>
          <Link className="primary-link" to="/orders">
            Back to orders
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="content-panel">
        <p className="eyebrow">Order detail</p>
        <h1>{order.id}</h1>
        <p className="lead">
          Deep links such as <code>/orders/{order.id}</code> are useful to test because
          they combine nested business paths with SPA fallback behavior.
        </p>
      </div>

      <div className="stats-grid detail-grid">
        <article className="stat-card">
          <p className="stat-label">Customer</p>
          <p className="stat-value small">{order.customer}</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Status</p>
          <p className="stat-value small">{order.status}</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Channel</p>
          <p className="stat-value small">{order.channel}</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Total</p>
          <p className="stat-value small">{order.total}</p>
        </article>
      </div>

      <Link className="secondary-link" to="/orders">
        Back to orders
      </Link>
    </section>
  )
}