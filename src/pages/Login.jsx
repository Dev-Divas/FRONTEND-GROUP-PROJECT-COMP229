
import { useState } from 'react';
import './Login.css';

function Login() {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <main className="login-page">
      <section className="login-container">
        <h1>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>

        <p className="login-subtitle">
          {isRegistering
            ? 'Create your account and discover luxury, pre-loved pieces.'
            : 'Sign in to discover luxury, pre-loved pieces.'}
        </p>

        <form className="login-form">
          {isRegistering && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" required />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input type="email" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" required />
          </div>

          {isRegistering && (
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" required />
            </div>
          )}

          <button type="submit" className="login-button">
            {isRegistering ? 'CREATE ACCOUNT' : 'SIGN IN'}
          </button>

          <p className="login-toggle">
            {isRegistering
              ? 'Already have an account?'
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
            >
              {isRegistering ? 'Sign In' : 'Create Account'}
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
