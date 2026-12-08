import { useState } from 'react';
import { useAuth } from '../components/AuthContext';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();        

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    try {
      await login(email, password);
      window.location.href = '/my-account';        // ← 原生跳转
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="login-page">
      <section className="login-container">
        <h1>Welcome Back</h1>
        <p className="login-subtitle">{error || 'Sign in to discover luxury, pre-loved pieces.'}</p>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="login-button">SIGN IN</button>
          <p className="login-toggle">
            Don't have an account?
            <button type="button" onClick={() => { window.location.href = '/register'; }}>Create Account</button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;