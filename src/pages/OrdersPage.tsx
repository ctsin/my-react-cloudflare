import { Link } from 'react-router-dom'
import { orders } from '../data/orders.ts'

export function OrdersPage() {
  return (
    <section className="page">
      <div className="content-panel">
        <p className="eyebrow">Orders</p>
        <h1>Recent order flow</h1>
        <p className="lead">
          A common business list page. Each row links to a detail route so you can
          verify direct navigation to nested URLs after deployment.
        </p>
      </div>

      <div className="table-panel">
        <div className="table-header table-row">
          <span>Order</span>
          <span>Customer</span>
          <span>Status</span>
          <span>Total</span>
          <span>Updated</span>
        </div>
        {orders.map((order) => (
          <Link className="table-row table-link" key={order.id} to={`/orders/${order.id}`}>
            <span>{order.id}</span>
            <span>{order.customer}</span>
            <span>{order.status}</span>
            <span>{order.total}</span>
            <span>{order.updatedAt}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}