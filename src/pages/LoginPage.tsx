import { Link } from 'react-router-dom'

export function LoginPage() {
  return (
    <section className="page auth-page">
      <div className="content-panel auth-panel">
        <p className="eyebrow">Login</p>
        <h1>Sign in to operations</h1>
        <p className="lead">
          This is a placeholder auth page route. In a real app, you would attach your
          actual login logic or identity provider callback here.
        </p>

        <form className="auth-form">
          <label className="form-field">
            <span>Work email</span>
            <input type="email" placeholder="ops@northstar.com" />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input type="password" placeholder="Enter your password" />
          </label>
          <button type="button" className="primary-button">
            Sign in
          </button>
        </form>

        <Link className="secondary-link" to="/dashboard">
          Preview dashboard route
        </Link>
      </div>
    </section>
  )
}