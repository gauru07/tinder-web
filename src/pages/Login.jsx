import styles from './Auth.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    emailId: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:3000/login',
        form,
        {
          withCredentials: true, // ⬅️ very important to allow cookies to be set
        }
      );

      if (res.status === 200) {
        alert('Login successful!');
        navigate('/'); // Navigate to landing or dashboard
      } else {
        alert('Login failed. Try again.');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data || 'Login error!');
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.card}>
        <h2 className={styles.title}>Login to DevTinder</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input
              type="email"
              name="emailId"
              value={form.emailId}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className={styles.button}>
            Login
          </button>
        </form>

        <p className={styles.switchText}>
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
